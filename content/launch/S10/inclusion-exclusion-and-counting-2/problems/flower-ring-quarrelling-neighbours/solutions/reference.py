import sys


MOD = 1000000007


def count_rings(n, pairs):
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % MOD
    degree = [0] * (n + 1)
    boss = list(range(n + 1))
    size = [1] * (n + 1)

    def find(x):
        while boss[x] != x:
            x = boss[x]
        return x

    total = 0

    def walk(at, used, chains):
        nonlocal total
        if at == len(pairs):
            term = n * fact[n - used - 1] * (1 << chains)
            total += -term if used % 2 else term  # viz: leaf
            return
        walk(at + 1, used, chains)
        u, v = pairs[at]
        if degree[u] == 2 or degree[v] == 2:
            return
        a, b = find(u), find(v)
        if a == b:
            if size[a] == n:
                total += 2 * n if n % 2 == 0 else -2 * n
            return
        if size[a] < size[b]:
            a, b = b, a
        joined = chains + 1 - (degree[u] > 0) - (degree[v] > 0)
        boss[b] = a
        size[a] += size[b]
        degree[u] += 1
        degree[v] += 1
        walk(at + 1, used + 1, joined)
        degree[u] -= 1
        degree[v] -= 1
        size[a] -= size[b]
        boss[b] = b

    walk(0, 0, 0)
    return total % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    pairs = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    print(count_rings(n, pairs))


main()
