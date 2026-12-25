import sys


def most_informed(n, f):
    # f[i] is the number nurse i calls; f[0] is unused.
    def whole(v):
        seen = set()
        while v not in seen:
            seen.add(v)
            v = f[v]
        return len(seen)

    if n <= 300:
        mine, v = set(), 1
        while v not in mine:
            mine.add(v)
            v = f[v]
        more = max((whole(w) for w in range(1, n + 1) if w not in mine), default=0)
        return min(n, len(mine) + more)
    extra = [-1] * (n + 1)
    at, known = 1, 0
    while extra[at] == -1:
        extra[at] = 0
        known += 1  # viz: known
        at = f[at]
    best = 0
    for start in range(2, n + 1):
        path = []
        at = start
        while extra[at] == -1:
            extra[at] = -2
            path.append(at)
            at = f[at]
        if extra[at] == -2:
            cut = path.index(at)
            ring = len(path) - cut
            for u in path[cut:]:
                extra[u] = ring
            del path[cut:]
        more = extra[at]
        for u in reversed(path):
            more += 1
            extra[u] = more  # viz: chain
        best = max(best, extra[start])
    return known + best


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(most_informed(data[0], [0] + data[1:]))


main()
