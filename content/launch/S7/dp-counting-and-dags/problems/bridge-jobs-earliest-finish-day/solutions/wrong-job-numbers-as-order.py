import sys


def finish_day(d, a, b):
    # job i takes d[i - 1] days; job b[j] waits for job a[j]. Return the days needed for all jobs.
    n = len(d)
    out = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for u, v in zip(a, b):
        out[u].append(v)
        waiting[v] += 1
    start = [0] * (n + 1)
    queue = list(range(1, n + 1))
    best = 0
    for u in queue:
        end = start[u] + d[u - 1]
        best = max(best, end)  # viz: done
        for v in out[u]:
            start[v] = max(start[v], end)
            waiting[v] -= 1
            pass
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    d = data[2:2 + n]
    rest = data[2 + n:]
    print(finish_day(d, rest[0:2 * m:2], rest[1:2 * m:2]))


main()
