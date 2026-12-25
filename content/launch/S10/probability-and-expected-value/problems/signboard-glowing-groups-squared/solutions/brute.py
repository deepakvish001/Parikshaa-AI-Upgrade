import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    M = 998244353
    n = data[0]
    hundred = pow(100, M - 2, M)
    p = [x * hundred % M for x in data[1:n + 1]]
    wires = [(data[i] - 1, data[i + 1] - 1) for i in range(n + 1, 3 * n - 1, 2)]
    total = 0
    for mask in range(1 << n):
        chance = 1
        for i in range(n):
            chance = chance * (p[i] if mask >> i & 1 else 1 - p[i]) % M
        group = list(range(n))
        for _ in range(n):
            for u, v in wires:
                if mask >> u & 1 and mask >> v & 1:
                    low = min(group[u], group[v])
                    group[u] = group[v] = low
        count = len({group[i] for i in range(n) if mask >> i & 1})
        total = (total + chance * count * count) % M
    print(total)


main()
