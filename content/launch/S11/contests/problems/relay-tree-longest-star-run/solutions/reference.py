import sys


def longest_runs(n, parent, c):
    # parent[i] for i = 1..n-1 is the parent (0-based) of station i. Return n lengths.
    store = [None] * n  # value -> run length, correct at the ends of a run
    best = [1] * n
    found = [0] * n
    kids = [[] for _ in range(n)]
    for i in range(1, n):
        kids[parent[i]].append(i)
    for v in range(n - 1, -1, -1):
        cur, top = {}, 1
        big = max(kids[v], key=lambda u: len(store[u]), default=-1)
        if big >= 0:
            cur, top = store[big], best[big]
        pending = [c[v]]
        for u in kids[v]:
            if u != big:
                pending.extend(store[u])
        for x in pending:
            if x not in cur:
                left = cur.get(x - 1, 0)
                right = cur.get(x + 1, 0)
                size = left + 1 + right
                cur[x] = size
                cur[x - left] = size
                cur[x + right] = size
                if size > top:
                    top = size  # viz: grow
        store[v], best[v], found[v] = cur, top, top  # viz: done
    return found


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    c = [int(x) for x in data[1:n + 1]]
    parent = [0] + [int(x) - 1 for x in data[n + 1:2 * n]]
    print(*longest_runs(n, parent, c))


main()
