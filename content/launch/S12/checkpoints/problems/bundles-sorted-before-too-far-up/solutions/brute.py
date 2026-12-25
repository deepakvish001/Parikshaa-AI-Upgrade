import sys


def main():
    d = sys.stdin.read().split()
    n = int(d[0])
    cap = {}
    def add(u, v, w):
        cap.setdefault(u, {})[v] = cap.setdefault(u, {}).get(v, 0) + w
        cap.setdefault(v, {}).setdefault(u, 0)
    par = [0] * (n + 1)
    S, T = 0, 2 * n + 1
    for i in range(1, n + 1):
        p, a, c, k = map(int, d[4 * i - 3:4 * i + 1])
        par[i] = p
        add(S, i, a)
        add(n + i, T, c)
        at = i
        for _ in range(k + 1):
            if at == 0:
                break
            add(i, n + at, 10**18)
            at = par[at]
    total = 0
    cap.setdefault(S, {})
    while True:
        seen = {S: None}
        order = [S]
        for u in order:
            for v, w in cap[u].items():
                if w > 0 and v not in seen:
                    seen[v] = u
                    order.append(v)
        if T not in seen:
            break
        path = []
        v = T
        while v != S:
            path.append((seen[v], v))
            v = seen[v]
        f = min(cap[u][v] for u, v in path)
        for u, v in path:
            cap[u][v] -= f
            cap[v][u] += f
        total += f
    print(total)


main()
