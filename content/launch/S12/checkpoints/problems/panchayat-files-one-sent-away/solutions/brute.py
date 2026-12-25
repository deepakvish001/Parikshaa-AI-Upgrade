import sys
import itertools


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    files = [tuple(int(x) for x in data[1 + 3 * i:4 + 3 * i]) for i in range(n)]
    best = None
    for gone in range(-1, n):
        rest = [files[i] for i in range(n) if i != gone]
        for order in itertools.permutations(rest):
            clock = 0
            total = 0 if gone < 0 else files[gone][2]
            for t, c, h in order:
                clock += t
                total += c * clock
            if best is None or total < best:
                best = total
    print(best)


main()
