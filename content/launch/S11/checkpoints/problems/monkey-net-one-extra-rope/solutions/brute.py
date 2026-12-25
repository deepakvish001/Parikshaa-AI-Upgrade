import sys
from functools import lru_cache

sys.setrecursionlimit(10000)


def cuts(shape):
    for i, child in enumerate(shape):
        rest = shape[:i] + shape[i + 1:]
        yield rest
        for smaller in cuts(child):
            yield tuple(sorted(rest + (smaller,)))


@lru_cache(maxsize=None)
def wins(shape):
    return any(not wins(after) for after in cuts(shape))


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        a, b = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        near[a].append(b)
        near[b].append(a)

    def shape(v, parent, u, extra):
        parts = [shape(w, v, u, extra) for w in near[v] if w != parent]
        if v == u:
            chain = ()
            for _ in range(extra - 1):
                chain = (chain,)
            parts.append(chain)
        return tuple(sorted(parts))

    out = []
    for u in range(1, n + 1):
        found = -1
        for extra in range(1, 41):
            if not wins(shape(1, 0, u, extra)):
                found = extra
                break
        out.append(found)
    print(*out)


main()
