import sys


def patrol_report(a, routes):
    # a[i] is the treasury of island i + 1. Return a list of (score, sets).
    mod = 1000000007
    n = len(a)
    root = list(range(n))
    low = a[:]
    many = [1] * n
    ring = [False] * n
    score, ways = 0, 1
    answer = []
    for u, v in routes:
        x, y = u - 1, v - 1
        while root[x] != x:
            root[x] = root[root[x]]
            x = root[x]
        while root[y] != y:
            root[y] = root[root[y]]
            y = root[y]
        for r in {x, y}:
            if ring[r]:
                continue
            score += low[r]
            ways = ways * pow(many[r], -1, mod) % mod
        if x == y:
            ring[x] = True
        else:
            root[y] = x
            ring[x] = ring[x] or ring[y]
            if low[y] < low[x]:
                low[x], many[x] = low[y], many[y]
            elif low[y] == low[x]:
                many[x] += many[y]
        if not ring[x]:
            score -= low[x]
            ways = ways * many[x] % mod
        answer.append((score, ways))  # viz: route
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    a = data[2:2 + n]
    routes = [(data[2 + n + 2 * j], data[3 + n + 2 * j]) for j in range(m)]
    for score, ways in patrol_report(a, routes):
        print(score, ways)


main()
