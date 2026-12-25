import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, length, view = data[2 + 4 * i:6 + 4 * i]
        adj[u].append((v, length, view))
        adj[v].append((u, length, view))
    best = [None, -1]

    def walk(u, seen, length, views):
        if best[0] is not None and length > best[0]:
            return
        if u == n:
            ordered = sorted(views, reverse=True)
            score = ordered[(len(views) + 1) // 2 - 1]
            if best[0] is None or length < best[0]:
                best[0], best[1] = length, score
            else:
                best[1] = max(best[1], score)
            return
        for v, extra, view in adj[u]:
            if v not in seen:
                walk(v, seen | {v}, length + extra, views + [view])

    walk(1, {1}, 0, [])
    print(best[1])


main()
