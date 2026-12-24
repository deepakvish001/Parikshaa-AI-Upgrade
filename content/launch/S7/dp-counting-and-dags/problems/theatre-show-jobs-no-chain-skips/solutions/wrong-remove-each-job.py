import sys


def must_jobs(d, a, b):
    # job i takes d[i - 1] days; b[j] waits for a[j]. Return the jobs on every longest chain, increasing.
    n = len(d)
    out = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for u, v in zip(a, b):
        out[u].append(v)
        waiting[v] += 1
    order = [u for u in range(1, n + 1) if waiting[u] == 0]
    start = [0] * (n + 1)
    for u in order:
        for v in out[u]:
            start[v] = max(start[v], start[u] + d[u - 1])
            waiting[v] -= 1
            if waiting[v] == 0:
                order.append(v)
    tail = [0] * (n + 1)
    for u in reversed(order):
        tail[u] = d[u - 1] + max((tail[v] for v in out[u]), default=0)
    longest = max(start[u] + tail[u] for u in order)
    critical = sorted((u for u in order if start[u] + tail[u] == longest), key=lambda u: start[u])
    found = []
    for gone in critical:
        best = [0] * (n + 1)
        top = 0
        for u in reversed(order):
            if u != gone:
                best[u] = d[u - 1] + max((best[v] for v in out[u]), default=0)
                top = max(top, best[u])
        if top < longest:
            found.append(gone)
    return sorted(found)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    rest = data[2 + n:]
    found = must_jobs(data[2:2 + n], rest[0:2 * m:2], rest[1:2 * m:2])
    print(len(found))
    print(*found)


main()
