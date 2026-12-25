import sys


def main():
    data = sys.stdin.read().split("\n")
    n, m, q = map(int, data[0].split())
    room = [0] * (n + 1)
    hand = 0
    last = 0
    sheet = {}
    for i in range(1, q + 1):
        w = data[i].split()
        op = w[0]
        res = 0
        if op == "in":
            last += 1
            room[int(w[1])] = last
            res = last
        elif op == "out":
            room[int(w[1])] = 0
        elif op == "note":
            k, r = int(w[1]), int(w[2])
            if room[r]:
                sheet[k] = room[r]
                res = 1
        alive = set(room)
        alive.add(hand)
        if op in ("call", "take"):
            a = sheet.get(int(w[1]), 0)
            res = a if a and a in alive else 0
            if op == "take":
                hand = res
        elif op == "free":
            hand = 0
        elif op == "stale":
            res = sum(1 for a in sheet.values() if a not in alive)
        alive = set(room)
        alive.add(hand)
        alive.discard(0)
        print(res, len(alive))


main()
