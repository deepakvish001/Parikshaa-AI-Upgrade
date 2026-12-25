import sys
from itertools import permutations


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    t = [int(x) for x in data[2:2 + n]]
    contracts = [(int(data[2 + n + 2 * j]), data[3 + n + 2 * j]) for j in range(m)]
    best = None
    for order in permutations(range(n)):
        day = 0
        done = {}
        for i in order:
            day += t[i]
            done[i] = day
        total = 0
        for p, need in contracts:
            total += p * max(done[i] for i in range(n) if need[i] == "1")
        if best is None or total < best:
            best = total
    print(best)


main()
