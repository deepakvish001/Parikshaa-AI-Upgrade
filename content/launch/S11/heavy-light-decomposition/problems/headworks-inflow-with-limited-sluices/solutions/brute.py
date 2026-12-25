import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    up = [0, 0] + [next(data) for _ in range(n - 1)]
    spring = [0] + [next(data) for _ in range(n)]
    cap = [0] + [next(data) for _ in range(n)]
    for _ in range(q):
        kind, v = next(data), next(data)
        if kind == 1:
            spring[v] = next(data)
        elif kind == 2:
            cap[v] = next(data)
        else:
            arriving = [0] * (n + 1)
            out = [0] * (n + 1)
            for u in range(n, 0, -1):
                out[u] = min(cap[u], spring[u] + arriving[u])
                arriving[up[u]] += out[u]
            print(out[v])


main()
