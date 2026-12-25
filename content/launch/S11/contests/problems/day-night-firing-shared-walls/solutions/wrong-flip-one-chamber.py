import sys


def cheapest_plan(R, C, day, night, right, down, corner):
    # day and night are R rows of C numbers; right, down and corner are the smaller tables.
    def price(s):
        cost = 0
        for i in range(R):
            for j in range(C):
                cost += night[i][j] if s[i * C + j] else day[i][j]
                if j + 1 < C and s[i * C + j] == s[i * C + j + 1]:
                    cost += right[i][j]
                if i + 1 < R and s[i * C + j] == s[i * C + j + C]:
                    cost += down[i][j]
                if i + 1 < R and j + 1 < C:
                    cost += corner[i][j] * ((s[i * C + j] != s[i * C + j + C + 1]) + (s[i * C + j + 1] != s[i * C + j + C]))
        return cost

    s = [int(night[i][j] < day[i][j]) for i in range(R) for j in range(C)]
    best = price(s)
    changed = True
    while changed:
        changed = False
        for v in range(R * C):
            s[v] ^= 1
            now = price(s)
            if now < best:
                best = now
                changed = True
            else:
                s[v] ^= 1
    return best
    nodes = R * C + 2
    source, sink = R * C, R * C + 1
    head = [[] for _ in range(nodes)]
    to = []
    cap = []

    def link(u, v, forward, backward):
        head[u].append(len(to))
        to.append(v)
        cap.append(forward)
        head[v].append(len(to))
        to.append(u)
        cap.append(backward)

    total = 0
    for i in range(R):
        for j in range(C):
            v = i * C + j
            zero, one = day[i][j], night[i][j]
            if (i + j) % 2:
                zero, one = one, zero
            low = min(zero, one)
            total += low  # every chamber pays at least this
            if one > low:
                link(source, v, one - low, 0)
            if zero > low:
                link(v, sink, zero - low, 0)
            if j + 1 < C:
                link(v, v + 1, right[i][j], right[i][j])
            if i + 1 < R:
                link(v, v + C, down[i][j], down[i][j])
            if i + 1 < R and j + 1 < C:
                link(v, v + C + 1, corner[i][j], corner[i][j])
                link(v + 1, v + C, corner[i][j], corner[i][j])

    while True:
        level = [-1] * nodes
        level[source] = 0
        queue = [source]
        for u in queue:
            for e in head[u]:
                if cap[e] and level[to[e]] < 0:
                    level[to[e]] = level[u] + 1
                    queue.append(to[e])
        if level[sink] < 0:  # viz: round
            return total
        start = [0] * nodes
        path = []
        u = source
        while True:
            if u == sink:
                push = min(cap[e] for e in path)
                for e in path:
                    cap[e] -= push
                    cap[e ^ 1] += push
                total += push  # viz: push
                path = []
                u = source
            arcs = head[u]
            while start[u] < len(arcs):
                e = arcs[start[u]]
                if cap[e] and level[to[e]] == level[u] + 1:
                    break
                start[u] += 1
            if start[u] < len(arcs):
                path.append(arcs[start[u]])
                u = to[path[-1]]
            elif path:
                level[u] = -1
                u = to[path.pop() ^ 1]
            else:
                break


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    R, C = data[0], data[1]
    at = 2
    tables = []
    for rows, cols in ((R, C), (R, C), (R, C - 1), (R - 1, C), (R - 1, C - 1)):
        tables.append([data[at + i * cols:at + (i + 1) * cols] for i in range(rows)])
        at += rows * cols
    print(cheapest_plan(R, C, *tables))


main()
