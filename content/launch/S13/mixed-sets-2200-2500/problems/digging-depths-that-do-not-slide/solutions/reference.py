import sys


class Network:
    def __init__(self, size):
        self.out = [[] for _ in range(size)]
        self.to = []
        self.room = []

    def link(self, u, v, size):
        self.out[u].append(len(self.to))
        self.to.append(v)
        self.room.append(size)
        self.out[v].append(len(self.to))
        self.to.append(u)
        self.room.append(0)

    def push(self, u, sink, limit):
        if u == sink:
            return limit
        out, to, room, level = self.out[u], self.to, self.room, self.level
        sent = 0
        while self.turn[u] < len(out):
            e = out[self.turn[u]]
            v = to[e]
            if room[e] and level[v] == level[u] + 1:
                got = self.push(v, sink, min(limit - sent, room[e]))
                if got:
                    room[e] -= got
                    room[e ^ 1] += got
                    sent += got
                    if sent == limit:
                        return sent
            self.turn[u] += 1
        return sent

    def flow(self, source, sink):
        total = 0
        while True:
            self.level = [-1] * len(self.out)
            self.level[source] = 0
            queue = [source]
            for u in queue:
                for e in self.out[u]:
                    if self.room[e] and self.level[self.to[e]] < 0:
                        self.level[self.to[e]] = self.level[u] + 1
                        queue.append(self.to[e])
            if self.level[sink] < 0:
                return total
            self.turn = [0] * len(self.out)
            total += self.push(source, sink, 10**15)


def best_dig(R, C, K, T, P, gain):
    # gain[i][d] for square i = row * C + column and depth d = 0..K, with gain[i][0] = 0.
    sys.setrecursionlimit(5000)
    source, sink = R * C * K, R * C * K + 1
    net = Network(R * C * K + 2)
    total = 0
    for i in range(R * C):
        dark = (i // C + i % C) % 2 == 0
        top = max(gain[i])
        total += top  # viz: chain
        for d in range(K + 1):
            # the node i * K + x - 1 says "depth is at least x", for x = 1..K
            low = i * K + d - 1
            if dark:
                net.link(source if d == 0 else low, sink if d == K else low + 1, top - gain[i][d])
            else:
                net.link(source if d == K else low + 1, sink if d == 0 else low, top - gain[i][d])
        if dark and P:
            row, column = divmod(i, C)
            for j in ([i - C] if row else []) + ([i + C] if row + 1 < R else []) + ([i - 1] if column else []) + ([i + 1] if column + 1 < C else []):
                for x in range(T + 1 - K, K + 1):
                    y = T + 1 - x  # one unit is paid when depth i >= x and depth j >= y
                    net.link(source if x <= 0 else i * K + x - 1, sink if y <= 0 else j * K + y - 1, P)
    return total - net.flow(source, sink)


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    R, C, K, T, P = data[:5]
    gain = [[0] + data[5 + i * K : 5 + i * K + K] for i in range(R * C)]
    print(best_dig(R, C, K, T, P, gain))


main()
