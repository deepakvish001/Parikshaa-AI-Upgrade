import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = [data[1 + 3 * i] for i in range(n)]
    low = [data[2 + 3 * i] for i in range(n)]
    high = [data[3 + 3 * i] for i in range(n)]
    rest = data[1 + 3 * n:]
    edges = [(rest[2 * k] - 1, rest[2 * k + 1] - 1) for k in range(n - 1)]
    seen = []
    final = a[:]
    out = [0] * n

    def go(k):
        if k == len(edges):
            if all(out[i] <= a[i] and low[i] <= final[i] <= high[i] for i in range(n)):
                seen.append(final[0])
            return
        u, v = edges[k]
        for f in range(-a[v], a[u] + 1):
            giver = u if f > 0 else v
            final[u] -= f
            final[v] += f
            out[giver] += abs(f)
            if out[giver] <= a[giver]:
                go(k + 1)
            final[u] += f
            final[v] -= f
            out[giver] -= abs(f)

    go(0)
    if seen:
        print(min(seen), max(seen))
    else:
        print(-1)


main()
