import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k, e = data[:4]
    stairs = data[4:4 + e]
    near = [[] for _ in range(n + 1)]
    base = 4 + e
    for i in range(m):
        u, v, c = data[base + 3 * i:base + 3 * i + 3]
        near[u].append((v, c))
        near[v].append((u, c))
    out = []
    for lost in range(1, k + 1):
        seen = [False] * (n + 1)
        for room in stairs:
            seen[room] = True
        queue = list(stairs)
        for u in queue:
            for v, c in near[u]:
                if c != lost and not seen[v]:
                    seen[v] = True
                    queue.append(v)
        out.append(n - len(queue))
    print(*out)


main()
