import sys
from itertools import permutations


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, p = data[0], data[1]
    batches = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    best = None
    for order in permutations(batches):
        now = worst = 0
        for r, d in order:
            now = max(now, r) + p
            worst = max(worst, now - d)
        if best is None or worst < best:
            best = worst
    print(best)


main()
