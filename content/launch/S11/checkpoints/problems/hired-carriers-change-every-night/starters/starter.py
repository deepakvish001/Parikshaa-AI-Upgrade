class Net:
    def __init__(self, n):
        self.head = [[] for _ in range(n + 1)]
        self.to = []
        self.cap = []

    def add(self, u, v, c):
        for a, b, room in ((u, v, c), (v, u, 0)):
            self.head[a].append(len(self.to))
            self.to.append(b)
            self.cap.append(room)

    def flow(self, s, t):
        to, cap, head = self.to, self.cap, self.head
        total = 0
        while True:
            level = [-1] * len(head)
            level[s] = 0
            queue = [s]
            for u in queue:
                for e in head[u]:
                    if cap[e] and level[to[e]] < 0:
                        level[to[e]] = level[u] + 1
                        queue.append(to[e])
                if level[t] >= 0:
                    break
            if level[t] < 0:
                return total
            at = [0] * len(head)
            path = []
            u = s
            while True:
                if u == t:
                    push = min([cap[e] for e in path])
                    for e in path:
                        cap[e] -= push
                        cap[e ^ 1] += push
                    total += push
                    path = []
                    u = s
                edges = head[u]
                i = at[u]
                deeper = level[u] + 1
                while i < len(edges) and not (cap[edges[i]] and level[to[edges[i]]] == deeper):
                    i += 1
                at[u] = i
                if i < len(edges):
                    path.append(edges[i])
                    u = to[edges[i]]
                elif path:
                    level[u] = -1
                    u = to[path.pop() ^ 1]
                    at[u] += 1
                else:
                    break


INF = 10**12


def fish_per_night(n, links, hired, nights):
    # TODO: your code here
    return []


def main():
    # read the input, solve, print
    pass


main()
