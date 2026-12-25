import sys
def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    base = 3 + 2 * m
    asks = [(data[base + 2 * j], data[base + 2 * j + 1]) for j in range(q)]
    par = list(range(2 * n + 2))

    def find(x):
        while par[x] != x:
            par[x] = par[par[x]]
            x = par[x]
        return x

    result = [0 if a == b else -1 for a, b in asks]
    waiting = [j for j, (a, b) in enumerate(asks) if a != b]
    for day in range(1, m + 1):
        u, v = data[1 + 2 * day], data[2 + 2 * day]
        par[find(2 * u)] = find(2 * v + 1)
        par[find(2 * u + 1)] = find(2 * v)
        left = []
        for j in waiting:
            a, b = asks[j]
            if find(2 * a) == find(2 * b):
                result[j] = day
            else:
                left.append(j)
        waiting = left
    print("\n".join(map(str, result)))
main()
