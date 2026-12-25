import sys


def shoulders(n, m, a, b):
    # lane i joins a[i] and b[i]. Return a string of n letters from L, R, B.
    g = [[] for _ in range(n + 1)]
    for u, v in zip(a, b):
        g[u].append(v)
        g[v].append(u)
    num = [0] * (n + 1)
    low = [0] * (n + 1)
    odd = [0] * (n + 1)
    par = [0] * (n + 1)
    nxt = [0] * (n + 1)
    edges = []
    blocks = []
    num[1] = low[1] = clock = 1
    stack = [1]
    while stack:
        u = stack[-1]
        if nxt[u] < len(g[u]):
            v = g[u][nxt[u]]
            nxt[u] += 1
            if not num[v]:
                clock += 1
                num[v] = low[v] = clock
                par[v] = u
                odd[v] = odd[u] ^ 1
                edges.append((u, v))
                stack.append(v)
            elif v != par[u] and num[v] < num[u]:
                edges.append((u, v))
                low[u] = min(low[u], num[v])
            continue
        stack.pop()
        p = par[u]
        if not p:
            continue
        low[p] = min(low[p], low[u])
        if low[u] > num[p] or p == 1:
            bad = False
            inside = []
            while True:
                x, y = edges.pop()
                if odd[x] == odd[y]:
                    bad = True
                if par[y] == x:
                    inside.append(y)
                if x == p and y == u:
                    break
            blocks.append((p, inside, bad))
    free = [0] * (n + 1)
    for top, inside, bad in reversed(blocks):
        for x in inside:
            free[x] = int(free[top] or bad)  # viz: pass
    return "".join("B" if free[x] else "LR"[odd[x]] for x in range(1, n + 1))


def main():
    d = sys.stdin.read().split()
    n, m = int(d[0]), int(d[1])
    a = [int(x) for x in d[2::2]]
    b = [int(x) for x in d[3::2]]
    print(shoulders(n, m, a, b))


main()
