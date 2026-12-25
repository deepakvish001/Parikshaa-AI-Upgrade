import sys


class Net:
    def __init__(self, n):
        self.g = [[] for _ in range(n)]
        self.to = []
        self.cap = []
        self.level = []

    def add(self, u, v, c, back=0):
        e = len(self.to)
        self.g[u].append(e)
        self.to.append(v)
        self.cap.append(c)
        self.g[v].append(e + 1)
        self.to.append(u)
        self.cap.append(back)
        return e

    def flow(self, s, t):
        g, to, cap = self.g, self.to, self.cap
        total = 0
        while True:
            level = [-1] * len(g)
            level[s] = 0
            queue = [s]
            for u in queue:
                for e in g[u]:
                    if cap[e] and level[to[e]] < 0:
                        level[to[e]] = level[u] + 1
                        queue.append(to[e])
            self.level = level
            if level[t] < 0:
                return total
            it = [0] * len(g)
            path = []
            u = s
            while True:
                if u == t:
                    f = min([cap[e] for e in path])
                    for e in path:
                        cap[e] -= f
                        cap[e ^ 1] += f
                    total += f
                    path = []
                    u = s
                    continue
                edges = g[u]
                i = it[u]
                while i < len(edges):
                    e = edges[i]
                    if cap[e] and level[to[e]] == level[u] + 1:
                        break
                    i += 1
                it[u] = i
                if i < len(edges):
                    path.append(edges[i])
                    u = to[edges[i]]
                elif u == s:
                    break
                else:
                    level[u] = -1
                    u = to[path.pop() ^ 1]
                    it[u] += 1


def earliest_minute(need, ready, per, can):
    # Return the earliest minute by which all pieces can be finished, or -1.
    k, w = len(need), len(ready)
    total = sum(need)
    for j in range(k):
        if all(row[j] == "0" for row in can):
            return -1

    def enough(minute):
        net = Net(w + k + 2)
        sink = w + k + 1
        for i in range(w):
            pieces = max(0, minute - ready[i]) // per[i]
            net.add(0, 1 + i, min(pieces, total))
            for j in range(k):
                if can[i][j] == "1":
                    net.add(1 + i, 1 + w + j, total)
        for j in range(k):
            net.add(1 + w + j, sink, need[j])
        return net.flow(0, sink) == total

    lo = 0
    hi = max(ready[i] + per[i] * total for i in range(w))
    while lo < hi:
        mid = (lo + hi) // 2
        if enough(mid):  # viz: try
            hi = mid
        else:
            lo = mid + 1
    return lo


def main():
    data = sys.stdin.read().split()
    k, w = int(data[0]), int(data[1])
    need = [int(x) for x in data[2:2 + k]]
    rows = data[2 + k:]
    ready = [int(rows[3 * i]) for i in range(w)]
    per = [int(rows[3 * i + 1]) for i in range(w)]
    can = [rows[3 * i + 2] for i in range(w)]
    print(earliest_minute(need, ready, per, can))


main()
