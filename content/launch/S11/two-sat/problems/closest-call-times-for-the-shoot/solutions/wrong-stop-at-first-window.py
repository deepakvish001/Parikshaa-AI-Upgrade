import sys


def components(nodes, tail, head):
    # Component number of every node; a component is numbered after all the ones it reaches.
    start = [0] * (nodes + 1)
    for u in tail:
        start[u + 1] += 1
    for u in range(nodes):
        start[u + 1] += start[u]
    fill = start[:]
    to = [0] * len(head)
    for u, v in zip(tail, head):
        to[fill[u]] = v
        fill[u] += 1
    seen = [0] * nodes
    low = [0] * nodes
    comp = [-1] * nodes
    edge = start[:]
    held = []
    timer = parts = 0
    for root in range(nodes):
        if seen[root]:
            continue
        work = [root]
        while work:
            u = work[-1]
            if not seen[u]:
                timer += 1
                seen[u] = low[u] = timer
                held.append(u)
            if edge[u] < start[u + 1]:
                v = to[edge[u]]
                edge[u] += 1
                if not seen[v]:
                    work.append(v)
                elif comp[v] < 0 and seen[v] < low[u]:
                    low[u] = seen[v]
                continue
            work.pop()
            if work and low[u] < low[work[-1]]:
                low[work[-1]] = low[u]
            if low[u] == seen[u]:
                while True:
                    w = held.pop()
                    comp[w] = parts
                    if w == u:
                        break
                parts += 1
    return comp

def closest_call_times(n, times, bans):
    # times[i] = (x, y) of actor i + 1; bans holds (a, p, b, q). Return the smallest spread, or -1.
    points = sorted((times[i][p], 2 * i + p) for i in range(n) for p in (0, 1))
    tail = []
    head = []
    for a, p, b, q in bans:
        first = 2 * a + p - 3
        second = 2 * b + q - 3
        tail.append(first)
        head.append(second ^ 1)
        tail.append(second)
        head.append(first ^ 1)
    inside = [0] * (2 * n)
    open_count = [0] * n

    def satisfiable():
        closed = [v for v in range(2 * n) if not inside[v]]
        comp = components(2 * n, tail + closed, head + [v ^ 1 for v in closed])
        return all(comp[2 * i] != comp[2 * i + 1] for i in range(n))

    present = 0
    best = -1
    left = 0
    for value, v in points:
        inside[v] = 1
        open_count[v // 2] += 1
        if open_count[v // 2] == 1:
            present += 1
        while present == n and satisfiable():  # viz: grow
            start, u = points[left]
            if best < 0 or value - start < best:
                best = value - start  # viz: keep
            left += 1
            inside[u] = 0
            open_count[u // 2] -= 1
            if open_count[u // 2] == 0:
                present -= 1
        if best >= 0:
            break
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    times = [data[2 + 2 * i:4 + 2 * i] for i in range(n)]
    bans = [data[2 + 2 * n + 4 * i:6 + 2 * n + 4 * i] for i in range(m)]
    print(closest_call_times(n, times, bans))


main()
