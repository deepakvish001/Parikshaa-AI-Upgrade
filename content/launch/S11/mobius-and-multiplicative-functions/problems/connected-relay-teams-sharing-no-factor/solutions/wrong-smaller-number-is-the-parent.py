import sys


MOD = 1000000007


def count_teams(n, codes, cables):
    near = [[] for _ in range(n + 1)]
    for u, v in cables:
        near[u].append(v)
        near[v].append(u)
    parent = [0] * (n + 1)
    order = [1]
    for u in order:
        for v in near[u]:
            if v != parent[u]:
                parent[v] = u
                order.append(v)
    parent = [0] * (n + 1)
    for u, v in cables:
        parent[max(u, v)] = min(u, v)
    order = list(range(1, n + 1))
    a = [0] + codes
    top = max(codes) + 1
    mu = [0] * top
    mu[1] = 1
    divisors = [[] for _ in range(top)]
    for d in range(1, top):
        for x in range(2 * d, top, d):
            mu[x] -= mu[d]
        if mu[d]:
            for x in range(d, top, d):
                divisors[x].append(d)
    stations = [[] for _ in range(top)]
    for u in order:
        for d in divisors[a[u]]:
            stations[d].append(u)
    ways = [1] * (n + 1)
    total = 0
    for d in range(1, top):
        group = stations[d]
        if not group:
            continue
        for u in group:
            ways[u] = 1
        found = 0
        for u in reversed(group):
            found += ways[u]  # viz: join
            p = parent[u]
            if p and a[p] % d == 0:
                ways[p] = ways[p] * (ways[u] + 1) % MOD
        total = (total + mu[d] * found) % MOD
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    rest = data[1 + n:]
    print(count_teams(n, data[1:1 + n], list(zip(rest[::2], rest[1::2]))))


main()
