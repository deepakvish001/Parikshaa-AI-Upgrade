import sys


def best_plan(u, g, rules):
    # u, g: the limit and worth of each hour; rules: (l, r, lo, hi). Return the best worth, or None.
    n = len(u)
    source, sink = n + 1, n + 2
    size = n + 3
    head = [[] for _ in range(size)]
    to, cap, cost = [], [], []

    def arc(a, b, room, price):
        head[a].append(len(to))
        to.append(b)
        cap.append(room)
        cost.append(price)
        head[b].append(len(to))
        to.append(a)
        cap.append(0)
        cost.append(-price)

    big = 10 ** 9
    for t in range(1, n + 1):
        arc(t - 1, t, big, u[t - 1])
        arc(t, t - 1, big, 0)
    for l, r, lo, hi in rules:
        arc(l - 1, r, big, hi)
        arc(r, l - 1, big, 0 if lo >= 0 else 0)
    value = [0] + list(g) + [0]
    for v in range(n + 1):
        b = value[v] - value[v + 1]
        if b > 0:
            arc(v, sink, b, 0)
        elif b < 0:
            arc(source, v, -b, 0)
    pi = [0] * size
    for _ in range(size + 1):
        changed = False
        for a in range(size):
            for e in head[a]:
                if cap[e] and pi[a] + cost[e] < pi[to[e]]:
                    pi[to[e]] = pi[a] + cost[e]
                    changed = True
        if not changed:
            break
    if changed:
        return None
    total = 0
    far = 10 ** 18
    while True:
        dist = [far] * size
        dist[source] = 0
        come = [-1] * size
        heap = [(0, source)]
        while heap:
            d, a = heappop(heap)
            if d > dist[a]:
                continue
            base = d + pi[a]
            for e in head[a]:
                if cap[e]:
                    b = to[e]
                    nd = base + cost[e] - pi[b]
                    if nd < dist[b]:
                        dist[b] = nd
                        come[b] = e
                        heappush(heap, (nd, b))
        if dist[sink] == far:
            break
        for v in range(size):
            if dist[v] < far:
                pi[v] += dist[v]
        add = big
        v = sink
        while v != source:
            add = min(add, cap[come[v]])
            v = to[come[v] ^ 1]
        v = sink
        while v != source:
            cap[come[v]] -= add
            cap[come[v] ^ 1] += add
            v = to[come[v] ^ 1]
        total += add * pi[sink]  # viz: push
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    u = data[2:2 + n]
    g = data[2 + n:2 + 2 * n]
    rules = [tuple(data[2 + 2 * n + 4 * j: 6 + 2 * n + 4 * j]) for j in range(m)]
    answer = best_plan(u, g, rules)
    print("NO" if answer is None else answer)


from heapq import heappush, heappop

main()
