import sys


def main():
    from itertools import combinations
    data = list(map(int, sys.stdin.read().split()))
    rows = [tuple(data[1 + 3 * i:4 + 3 * i]) for i in range(data[0])]
    best = -1
    for size in (3, 4):
        for group in combinations(rows, size):
            safe = True
            for x, y, _ in group:
                turns = [x * v - y * u for u, v, _ in group]
                if not (max(turns) > 0 and min(turns) < 0):
                    safe = False
                    break
            if safe:
                cost = sum(c for _, _, c in group)
                if best < 0 or cost < best:
                    best = cost
    print(best)


main()
