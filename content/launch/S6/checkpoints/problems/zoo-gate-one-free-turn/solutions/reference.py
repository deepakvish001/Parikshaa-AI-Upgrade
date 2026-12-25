import sys


def best_gate(n, paths):
    # paths is a list of (u, v, w), one way from u to v. Return (entrance, cost).
    adj = [[] for _ in range(n + 1)]
    for u, v, w in paths:
        adj[u].append((v, w, False))
        adj[v].append((u, w, True))
    par = [0] * (n + 1)
    pw = [0] * (n + 1)
    up = [False] * (n + 1)
    order = [1]
    for x in order:
        for y, w, upward in adj[x]:
            if y != par[x]:
                par[y] = x
                pw[y] = w
                up[y] = upward
                order.append(y)
    total = [0] * (n + 1)
    total[1] = sum(pw[x] for x in order if up[x])
    sub = [pw[x] if up[x] else 0 for x in range(n + 1)]
    first = [0] * (n + 1)
    second = [0] * (n + 1)
    for x in reversed(order[1:]):
        p = par[x]
        sub[x] = max(sub[x], first[x])
        if sub[x] > first[p]:
            first[p], second[p] = sub[x], first[p]
        else:
            second[p] = max(second[p], sub[x])
    down = [0] * (n + 1)
    side = [0] * (n + 1)
    for x in order[1:]:
        p = par[x]
        if up[x]:
            total[x] = total[p] - pw[x]
            down[x] = down[p]
        else:
            total[x] = total[p] + pw[x]
            down[x] = max(down[p], pw[x])
        side[x] = max(side[p], second[p] if sub[x] == first[p] else first[p])  # viz: move
    best, cost = 0, None
    for x in range(1, n + 1):
        here = total[x] - max(down[x], side[x], first[x])
        if cost is None or here < cost:
            best, cost = x, here
    return best, cost


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    paths = [tuple(data[1 + 3 * i:4 + 3 * i]) for i in range(n - 1)]
    print(*best_gate(n, paths))


main()
