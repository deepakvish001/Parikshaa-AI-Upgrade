import sys


def cheapest_trip(east, south):
    n = len(east)
    m = len(east[0]) + 1
    cost = [0] * m
    for r in range(n):
        for c in range(m):
            north = cost[c] + south[r - 1][c] if r > 0 else 10**9
            west = cost[c - 1] + east[r][c - 1] if c > 0 else 10**9
            cost[c] = min(north, west) if r + c > 0 else 0  # viz: junction
    return cost[m - 1]


def main():
    it = iter(int(x) for x in sys.stdin.read().split())
    n, m = next(it), next(it)
    east = [[next(it) for _ in range(m - 1)] for _ in range(n)]
    south = [[next(it) for _ in range(m)] for _ in range(n - 1)]
    print(cheapest_trip(east, south))


main()
