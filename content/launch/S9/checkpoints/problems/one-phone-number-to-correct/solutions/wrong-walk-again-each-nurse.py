import sys


def most_informed(n, f):
    # f[i] is the number nurse i calls; f[0] is unused.
    extra = [-1] * (n + 1)  # new nurses reached from here; -1 unknown, -2 on the path
    at, known = 1, 0
    while extra[at] == -1:
        extra[at] = 0
        known += 1  # viz: known
        at = f[at]
    best = 0
    for start in range(2, n + 1):
        if extra[start] == 0:
            continue
        seen = set()
        v = start
        while extra[v] != 0 and v not in seen:
            seen.add(v)
            v = f[v]
        best = max(best, len(seen))
    for start in []:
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
