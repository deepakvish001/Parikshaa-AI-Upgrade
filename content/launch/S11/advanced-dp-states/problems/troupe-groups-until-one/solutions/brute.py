import sys
from functools import lru_cache


def main():
    data = sys.stdin.read().split()
    sizes = [int(x) for x in data[1:]]
    n = sum(sizes)
    start = []
    for g, s in enumerate(sizes):
        start += [g] * s

    def tidy(labels):
        names = {}
        return tuple(names.setdefault(x, len(names)) for x in labels)

    @lru_cache(maxsize=None)
    def solve(labels):
        if len(set(labels)) == 1:
            return 0.0
        total, useful, later = 0, 0, 0.0
        for i in range(n):
            for j in range(i + 1, n):
                total += 1
                if labels[i] != labels[j]:
                    useful += 1
                    old, new = labels[j], labels[i]
                    later += solve(tidy([new if x == old else x for x in labels]))
        return (total + later) / useful

    print("%.9f" % solve(tidy(start)))


main()
