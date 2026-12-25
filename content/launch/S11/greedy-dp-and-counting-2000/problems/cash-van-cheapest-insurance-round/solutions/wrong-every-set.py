import sys
from itertools import combinations, permutations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, goal = data[0], data[1]
    atm = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    best = None
    for size in range(1, n + 1):
        for chosen in combinations(atm, size):
            if sum(a for a, t in chosen) < goal:
                continue
            for order in permutations(chosen):
                clock = 0
                cost = 0
                for a, t in order:
                    clock += t
                    cost += a * clock
                if best is None or cost < best:
                    best = cost
    print(best)


main()
