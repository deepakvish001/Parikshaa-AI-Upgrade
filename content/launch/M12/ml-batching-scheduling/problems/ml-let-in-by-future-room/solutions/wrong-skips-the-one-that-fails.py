import sys


def look_ahead(inside):
    peak, when = 0, 0
    last = max([r for h, r in inside], default=0)
    for s in range(1, last + 1):
        room = 0
        for h, r in inside:
            if r >= s:
                room += h + s
        if room > peak:
            peak, when = room, s
    return peak, when


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        k, q, limit = data[at:at + 3]
        at += 3
        rows = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(k + q)]
        at += 2 * (k + q)
        inside = rows[:k]
        entered = 0
        for row in rows[k:]:
            if look_ahead(inside + [row])[0] > limit:
                continue
            inside.append(row)
            entered += 1
        peak, when = look_ahead(inside)
        print(entered, peak, when)


main()
