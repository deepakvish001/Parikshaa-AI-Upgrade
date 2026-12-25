import sys


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    up = [0, 0] + [next(data) for _ in range(n - 1)]
    spring = [0] + [next(data) for _ in range(n)]
    cap = [0] + [next(data) for _ in range(n)]
    arriving = [0] * (n + 1)
    out = [0] * (n + 1)
    for u in range(n, 0, -1):
        out[u] = min(cap[u], spring[u] + arriving[u])
        arriving[up[u]] += out[u]
    for _ in range(q):
        kind, v = next(data), next(data)
        if kind == 3:
            print(out[v])
            continue
        if kind == 1:
            spring[v] = next(data)
        else:
            cap[v] = next(data)
        while v:
            now = min(cap[v], spring[v] + arriving[v])
            if now == out[v]:
                break
            arriving[up[v]] += now - out[v]
            out[v] = now
            v = up[v]


main()
