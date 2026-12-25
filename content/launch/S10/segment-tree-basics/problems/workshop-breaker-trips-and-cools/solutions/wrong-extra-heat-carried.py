import sys


def breaker_runs(c, w, events):
    # events: (1, i, x) or (2, l, r, h). Return a (trips, heat) pair for every type 2.
    n = len(w)
    size = 1
    while size < n:
        size *= 2
    end = [list(range(c)) for _ in range(2 * size)]
    trips = [[0] * c for _ in range(2 * size)]

    def leaf(v, load):
        for s in range(c):
            full = s + load >= c
            end[v][s] = (s + load) % c if full else s + load
            trips[v][s] = 1 if full else 0

    def pull(v):
        a, b = 2 * v, 2 * v + 1
        mid = end[a]
        end[v] = [end[b][m] for m in mid]
        trips[v] = [t + trips[b][m] for t, m in zip(trips[a], mid)]

    for i in range(n):
        leaf(size + i, w[i])
    for v in range(size - 1, 0, -1):
        pull(v)

    answers = []
    for e in events:
        if e[0] == 1:
            v = size + e[1] - 1
            leaf(v, e[2])
            while v > 1:
                v //= 2
                pull(v)  # viz: pull
            continue
        _, l, r, heat = e
        left, right = [], []
        lo, hi = size + l - 1, size + r
        while lo < hi:
            if lo & 1:
                left.append(lo)
                lo += 1
            if hi & 1:
                hi -= 1
                right.append(hi)
            lo //= 2
            hi //= 2
        total = 0
        for v in left + right[::-1]:
            total += trips[v][heat]
            heat = end[v][heat]  # viz: pass
        answers.append((total, heat))
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q, c = d[0], d[1], d[2]
    w = d[3:3 + n]
    events = []
    p = 3 + n
    for _ in range(q):
        step = 3 if d[p] == 1 else 4
        events.append(tuple(d[p:p + step]))
        p += step
    for trips, heat in breaker_runs(c, w, events):
        print(trips, heat)


main()
