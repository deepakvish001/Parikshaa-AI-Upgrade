import sys


def earliest_boarding(n, edges, s, E, start, gate):
    # edges is a list of (u, v). Announcement i: from minute start[i] the gate is gate[i].
    near = [[] for _ in range(n + 1)]
    for u, v in edges:
        near[u].append(v)
        near[v].append(u)
    dist = [-1] * (2 * n + 2)
    dist[2 * s] = 0
    order = [2 * s]
    for state in order:
        v = state >> 1
        d = dist[state] + 1  # viz: pop
        for w in near[v]:
            nxt = 2 * w + (d & 1)
            if dist[nxt] < 0:
                dist[nxt] = d
                order.append(nxt)
    k = len(start)
    for i in range(k):
        last = E if i == k - 1 else min(E, start[i + 1] - 1)
        best = -1
        options = sorted((dist[2 * gate[i] + q], q) for q in (0, 1) if dist[2 * gate[i] + q] >= 0)
        for d, p in options[:1]:
            t = max(d, start[i])
            if t % 2 != p:
                t += 1
            if t <= last and (best < 0 or t < best):
                best = t
        if best >= 0:
            return best
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k, s, E = data[:5]
    edges = [(data[5 + 2 * i], data[6 + 2 * i]) for i in range(m)]
    calls = data[5 + 2 * m:]
    print(earliest_boarding(n, edges, s, E, calls[0::2], calls[1::2]))


main()
