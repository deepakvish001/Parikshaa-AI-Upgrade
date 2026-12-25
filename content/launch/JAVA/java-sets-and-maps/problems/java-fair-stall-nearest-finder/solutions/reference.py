import sys
from bisect import bisect_left, insort


def main():
    it = iter(sys.stdin.read().split())
    q = int(next(it))
    places = []
    names = {}
    out = []
    for _ in range(q):
        op = next(it)
        if op == "open":
            p = int(next(it))
            if p not in names:
                insort(places, p)
            names[p] = next(it)
        elif op == "close":
            p = int(next(it))
            if p in names:
                del names[p]
                del places[bisect_left(places, p)]
        else:
            x, r = int(next(it)), int(next(it))
            i = bisect_left(places, x)
            near = [(abs(p - x), p) for p in places[max(i - 1, 0):i + 1]]
            near = [t for t in near if t[0] <= r]
            out.append(names[min(near)[1]] if near else "none")
    print("\n".join(out))


main()
