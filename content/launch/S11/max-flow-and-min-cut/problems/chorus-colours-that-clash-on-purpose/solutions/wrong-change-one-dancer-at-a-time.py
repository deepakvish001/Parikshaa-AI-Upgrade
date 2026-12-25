import sys


class Net:
    def __init__(self, size):
        self.g = [[] for _ in range(size)]
        self.to = []
        self.cap = []

    def add(self, u, v, c, back=0):
        for a, b, room in ((u, v, c), (v, u, back)):
            self.g[a].append(len(self.to))
            self.to.append(b)
            self.cap.append(room)

    def run(self, s, t):
        g, to, cap, total = self.g, self.to, self.cap, 0
        while True:
            level = [-1] * len(g)
            level[s] = 0
            queue = [s]
            for u in queue:
                for e in g[u]:
                    if cap[e] and level[to[e]] < 0:
                        level[to[e]] = level[u] + 1
                        queue.append(to[e])
            if level[t] < 0:
                return total
            it = [0] * len(g)
            path, u = [], s
            while True:
                if u == t:
                    f = min(cap[e] for e in path)
                    for e in path:
                        cap[e] -= f
                        cap[e ^ 1] += f
                    total += f
                    path, u = [], s
                    continue
                row, i, deeper = g[u], it[u], level[u] + 1
                while i < len(row) and not (cap[row[i]] and level[to[row[i]]] == deeper):
                    i += 1
                it[u] = i
                if i < len(row):
                    path.append(row[i])
                    u = to[row[i]]
                elif path:
                    level[u] = -1
                    u = to[path.pop() ^ 1]
                    it[u] += 1
                else:
                    break

def most_applause(white, red, across, down):
    # white and red are r x c, across is r x (c - 1), down is (r - 1) x c. Return the best total.
    r, c = len(white), len(white[0])
    col = [[int(red[i][j] > white[i][j]) for j in range(c)] for i in range(r)]

    def gain(i, j, k):
        g = red[i][j] if k else white[i][j]
        if j and col[i][j - 1] != k:
            g += across[i][j - 1]
        if j + 1 < c and col[i][j + 1] != k:
            g += across[i][j]
        if i and col[i - 1][j] != k:
            g += down[i - 1][j]
        if i + 1 < r and col[i + 1][j] != k:
            g += down[i][j]
        return g

    changed = True
    while changed:
        changed = False
        for i in range(r):
            for j in range(c):
                if gain(i, j, 1 - col[i][j]) > gain(i, j, col[i][j]):
                    col[i][j] ^= 1
                    changed = True
    s = 0
    for i in range(r):
        for j in range(c):
            s += red[i][j] if col[i][j] else white[i][j]
            if j + 1 < c and col[i][j] != col[i][j + 1]:
                s += across[i][j]
            if i + 1 < r and col[i][j] != col[i + 1][j]:
                s += down[i][j]
    return s
    end = r * c + 1
    net = Net(end + 1)
    total = 0
    for i in range(r):
        for j in range(c):
            node = i * c + j + 1
            w, v = white[i][j], red[i][j]
            if (i + j) % 2:
                w, v = v, w
            total += w + v  # viz: cell
            net.add(0, node, w)
            net.add(node, end, v)
            if j + 1 < c:
                k = across[i][j]
                total += k
                net.add(node, node + 1, k, k)
            if i + 1 < r:
                k = down[i][j]
                total += k
                net.add(node, node + c, k, k)
    return total - net.run(0, end)


def main():
    data = iter(int(x) for x in sys.stdin.read().split())
    r, c = next(data), next(data)
    white = [[next(data) for _ in range(c)] for _ in range(r)]
    red = [[next(data) for _ in range(c)] for _ in range(r)]
    across = [[next(data) for _ in range(c - 1)] for _ in range(r)]
    down = [[next(data) for _ in range(c)] for _ in range(r - 1)]
    print(most_applause(white, red, across, down))


main()
