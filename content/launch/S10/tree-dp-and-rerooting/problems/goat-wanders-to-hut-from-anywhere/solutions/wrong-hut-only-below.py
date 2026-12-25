import sys


def wander_times(n, huts, trails):
    # trails holds (u, v, t, w). Return a list of n expected times for villages 1..n.
    near = [[] for _ in range(n + 1)]
    total, cost = [0] * (n + 1), [0] * (n + 1)
    for u, v, t, w in trails:
        near[u].append((v, w))
        near[v].append((u, w))
        total[u] += w
        total[v] += w
        cost[u] += t * w
        cost[v] += t * w
    hut = [False] * (n + 1)
    for h in huts:
        hut[h] = True
    parent, up = [0] * (n + 1), [0] * (n + 1)
    order = [1]
    for u in order:
        for v, w in near[u]:
            if v != parent[u]:
                parent[v] = u
                up[v] = w
                order.append(v)
    a, b, free = [0.0] * (n + 1), [0.0] * (n + 1), [0.0] * (n + 1)
    top = [float(x) for x in cost]
    away = [0.0] * (n + 1)
    for v in reversed(order):
        p = parent[v]
        if hut[v]:
            free[v] = 1.0
        else:
            below = up[v] + away[v]
            a[v] = top[v] / below if below else 0.0
            b[v] = up[v] / below if below else 0.0
            free[v] = away[v] / below if below else 0.0
        if p:
            top[p] += up[v] * a[v]  # viz: fold
            away[p] += up[v] * free[v]
    answer = [0.0] * (n + 1)
    for v in order:
        answer[v] = 0.0 if hut[v] else (top[v] / away[v] if away[v] else a[v] + b[v] * answer[parent[v]])
    return answer[1:]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    huts = data[2:2 + k]
    trails = [data[i:i + 4] for i in range(2 + k, len(data), 4)]
    print(" ".join("%.9f" % x for x in wander_times(n, huts, trails)))


main()
