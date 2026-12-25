import sys


def fail(msg):
    print(msg)
    sys.exit(1)


def main():
    data = open(sys.argv[1]).read().split()
    n = int(data[0])
    e = [int(x) for x in data[1:]]
    want = open(sys.argv[2]).read().split()
    out = open(sys.argv[3]).read().split()
    if not out or out[0] not in ("YES", "NO"):
        fail("the first word must be YES or NO")
    if out[0] != want[0]:
        fail(f"expected {want[0]}")
    if out[0] == "NO":
        if len(out) != 1:
            fail("extra tokens after NO")
        return
    if len(out) != 2 * n - 1:
        fail("expected n - 1 paths")
    adj = [[] for _ in range(n)]
    for i in range(1, len(out), 2):
        a, b = out[i], out[i + 1]
        if not (a.isdigit() and b.isdigit()) or len(a) > 6 or len(b) > 6:
            fail("not a tent number")
        a, b = int(a) - 1, int(b) - 1
        if not (0 <= a < n and 0 <= b < n) or a == b:
            fail("bad path")
        adj[a].append(b)
        adj[b].append(a)

    def bfs(s):
        dist = [-1] * n
        dist[s] = 0
        queue = [s]
        for u in queue:
            for v in adj[u]:
                if dist[v] < 0:
                    dist[v] = dist[u] + 1
                    queue.append(v)
        return dist

    first = bfs(0)
    if min(first) < 0:
        fail("not every tent can be reached")
    x = bfs(first.index(max(first)))
    y = bfs(x.index(max(x)))
    for i in range(n):
        if max(x[i], y[i]) != e[i]:
            fail(f"tent {i + 1} has farthest distance {max(x[i], y[i])}, not {e[i]}")


main()
