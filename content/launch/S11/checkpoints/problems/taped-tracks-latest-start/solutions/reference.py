import sys


def latest_start(n, p, w, d):
    # p, w, d are indexed by place 2..n. Return the latest start, or -1.
    kids = [[] for _ in range(n + 1)]
    tour = [0] * (n + 1)
    latest = [0] * (n + 1)
    for v in range(n, 0, -1):
        limit = d[v] if v > 1 else 10**18
        used = 0
        kids[v].sort()
        for due, c in kids[v]:
            limit = min(limit, latest[c] - w[c] - used)
            used += tour[c] + 2 * w[c]
        latest[v], tour[v] = limit, used  # viz: place
        if v > 1:
            kids[p[v]].append((limit + w[v] + used, v))
    return max(latest[1], -1)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(latest_start(n, [0, 0] + data[1::3], [0, 0] + data[2::3], [0, 0] + data[3::3]))


main()
