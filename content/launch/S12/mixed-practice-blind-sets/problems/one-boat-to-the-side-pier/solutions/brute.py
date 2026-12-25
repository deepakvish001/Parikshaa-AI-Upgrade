import sys
import itertools


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[:2]
    boats = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    best = None
    for side in range(-1, n):
        rest = [b for i, b in enumerate(boats) if i != side]
        extra = 0 if side < 0 else boats[side][1] * (boats[side][0] + d)
        for order in itertools.permutations(rest):
            clock, total = 0, extra
            for t, w in order:
                clock += t
                total += w * clock
            if best is None or total < best:
                best = total
    print(best)


main()
