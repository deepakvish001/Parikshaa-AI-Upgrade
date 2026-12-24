import sys


def main():
    from itertools import combinations
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    flooded = data[2:2 + n]
    roads = [data[i:i + 3] for i in range(2 + n, 2 + n + 3 * m, 3)]
    best = -1
    for chosen in combinations(roads, n - 1):
        degree = [0] * n
        for u, v, c in chosen:
            degree[u - 1] += 1
            degree[v - 1] += 1
        if any(flooded[i] and degree[i] > 1 for i in range(n)):
            continue
        seen = {1}
        for _ in range(n):
            for u, v, c in chosen:
                if u in seen or v in seen:
                    seen.add(u)
                    seen.add(v)
        cost = sum(r[2] for r in chosen)
        if len(seen) == n and (best < 0 or cost < best):
            best = cost
    print(best)


main()
