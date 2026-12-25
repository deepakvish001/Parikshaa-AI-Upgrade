import sys


def cheapest_plan(n, days, cost, rules, shares):
    huge = 1 << 50
    size = 2 + n * (days - 1)
    to, cap = [], []
    out = [[] for _ in range(size)]

    def node(i, d):
        if d == 1:
            return 0
        if d == days + 1:
            return 1
        return 2 + i * (days - 1) + d - 2

    def edge(u, v, forward, backward=0):
        if u == v:
            return
        out[u].append(len(to))
        to.append(v)
        cap.append(forward)
        out[v].append(len(to))
        to.append(u)
        cap.append(backward)

    for i in range(n):
        for d in range(1, days + 1):
            edge(node(i, d), node(i, d + 1), cost[i][d - 1], huge)  # viz: chain
    for x, y, g in rules:
        for d in range(1, days + 1):
            target = node(y - 1, d + g) if d + g <= days else 1
            edge(node(x - 1, d), target, huge)
    for u, v, w in shares:
        for d in range(2, days + 1):
            edge(node(u - 1, d), node(v - 1, d), w, w)

    total = 0
    while total < huge:
        level = [-1] * size
        level[0] = 0
        queue = [0]
        for u in queue:
            for e in out[u]:
                if cap[e] and level[to[e]] < 0:
                    level[to[e]] = level[u] + 1
                    queue.append(to[e])
        if level[1] < 0:
            break
        used = [0] * size
        path = []
        u = 0
        while total < huge:
            if u == 1:
                push = min(cap[e] for e in path)
                total += push
                first = -1
                for k, e in enumerate(path):
                    cap[e] -= push
                    cap[e ^ 1] += push
                    if first < 0 and not cap[e]:
                        first = k
                u = to[path[first] ^ 1]
                del path[first:]
                continue
            while used[u] < len(out[u]):
                e = out[u][used[u]]
                if cap[e] and level[to[e]] == level[u] + 1:
                    break
                used[u] += 1
            if used[u] < len(out[u]):
                path.append(out[u][used[u]])
                u = to[path[-1]]
            else:
                level[u] = -1
                if not path:
                    break
                u = to[path.pop() ^ 1]
                used[u] += 1
    return total if total < huge else -1


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, days, a, s = data[:4]
    at = 4
    cost = []
    for _ in range(n):
        cost.append(data[at:at + days])
        at += days
    rules = [data[at + 3 * i:at + 3 * i + 3] for i in range(a)]
    at += 3 * a
    shares = [data[at + 3 * i:at + 3 * i + 3] for i in range(s)]
    print(cheapest_plan(n, days, cost, rules, shares))


main()
