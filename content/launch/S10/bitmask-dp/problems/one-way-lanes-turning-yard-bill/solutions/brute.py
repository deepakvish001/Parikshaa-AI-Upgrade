import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    lanes = [(data[2 + 2 * i] - 1, data[3 + 2 * i] - 1) for i in range(m)]
    deg = [0] * n
    for a, b in lanes:
        deg[a] += 1
        deg[b] += 1
    at = 2 + 2 * m
    yard = []
    for v in range(n):
        yard.append(data[at: at + deg[v] + 1])
        at += deg[v] + 1
    best = None
    for code in range(1 << m):
        into = [0] * n
        out = [[] for _ in range(n)]
        for i, (a, b) in enumerate(lanes):
            if code >> i & 1:
                a, b = b, a
            out[a].append(b)
            into[b] += 1
        total = sum(yard[v][into[v]] for v in range(n))
        left = into[:]
        ready = [v for v in range(n) if left[v] == 0]
        for v in ready:
            for u in out[v]:
                left[u] -= 1
                if left[u] == 0:
                    ready.append(u)
        if len(ready) == n and (best is None or total < best):
            best = total
    print(best)


main()
