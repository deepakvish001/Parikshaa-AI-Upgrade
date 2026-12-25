import sys


def must_jobs(d, a, b):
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
    critical = [u for u in order if start[u] + tail[u] == longest]
    same = {}
    for u in critical:
        same[start[u]] = same.get(start[u], 0) + 1
    # wrong: a critical job alone at its start time may still be covered by a longer job
    return sorted(u for u in critical if same[start[u]] == 1)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    rest = data[2 + n:]
    found = must_jobs(data[2:2 + n], rest[0:2 * m:2], rest[1:2 * m:2])
    print(len(found))
    print(*found)


main()
