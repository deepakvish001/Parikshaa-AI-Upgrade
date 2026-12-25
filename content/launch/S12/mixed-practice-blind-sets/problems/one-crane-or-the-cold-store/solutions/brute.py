import sys
from itertools import permutations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    boats = [data[1 + 3 * i: 4 + 3 * i] for i in range(n)]
    best = 10**18
    for mask in range(1 << n):
        away = sum(boats[i][2] for i in range(n) if not mask >> i & 1)
        kept = [boats[i] for i in range(n) if mask >> i & 1]
        for order in permutations(kept):
            clock, loss = 0, away
            for t, d, p in order:
                clock += t
                loss += d * clock
            best = min(best, loss)
    print(best)


main()
