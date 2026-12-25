import sys


def main():
    data = sys.stdin.read().split("\n")
    n, m, q = map(int, data[0].split())
    place = {}
    newest = {}
    spons = {}
    total = {}
    held = {}
    photo = 0
    last = 0
    for t in range(1, q + 1):
        w = data[t].split()
        op = w[0]
        a = [int(x) for x in w[1:]]
        sponsor_banner = None
        if op in ("open", "ask", "photo"):
            s = a[-1] if op == "open" else a[0]
            b = newest.get(s, 0)
            sponsor_banner = b if b and (held.get(b, 0) > 0 or photo == b) else 0
        if op == "open":
            if a[0] in place:
                res = "0"
            else:
                b = sponsor_banner
                if not b:
                    last += 1
                    b = last
                    newest[a[1]] = b
                    total[b] = 0
                held[b] = held.get(b, 0) + 1
                place[a[0]] = [b, 0]
                res = "1"
        elif op == "close":
            if a[0] in place:
                b, sales = place.pop(a[0])
                held[b] -= 1
                if not held[b]:
                    del held[b]
                res = str(sales)
            else:
                res = "-1"
        elif op == "shift":
            if a[0] in place and a[1] not in place:
                place[a[1]] = place.pop(a[0])
                res = "1"
            else:
                res = "0"
        elif op == "sell":
            if a[0] in place:
                place[a[0]][1] += a[1]
                total[place[a[0]][0]] += a[1]
                res = "1"
            else:
                res = "0"
        elif op == "ask":
            b = sponsor_banner
            res = f"{b} {held.get(b, 0) + (photo == b)} {total[b]}" if b else "none"
        elif op == "photo":
            photo = sponsor_banner
            res = str(photo)
        else:
            photo = 0
            res = "0"
        banners = len(held) + (1 if photo and photo not in held else 0)
        print(res, len(place), banners)


main()
