import sys
from functools import lru_cache


@lru_cache(maxsize=None)
def can(d):
    if not any(d):
        return True
    n = len(d)
    big = max(range(n), key=lambda i: d[i])
    for j in range(n):
        if j == big:
            continue
        for i, k in ((big, j), (j, big)):
            if d[i] >= 1 and d[k] >= 2:
                e = list(d)
                e[i] -= 1
                e[k] -= 2
                if can(tuple(e)):
                    return True
    return False


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n = data[at]
        a = data[at + 1:at + 1 + n]
        at += 1 + n
        found = None
        for T in range(max(a), max(a) + 40):
            d = tuple(T - v for v in a)
            if sum(d) % 3 == 0 and can(d):
                found = list(d)
                break
        if found is None:
            print(-1)
            continue
        d, jobs, m = found, {}, sum(found) // 3
        while any(d):
            big = max(range(n), key=lambda i: d[i])
            for i, k in [p for j in range(n) if j != big for p in ((big, j), (j, big))]:
                if d[i] >= 1 and d[k] >= 2:
                    e = list(d)
                    e[i] -= 1
                    e[k] -= 2
                    if can(tuple(e)):
                        d = e
                        jobs[i, k] = jobs.get((i, k), 0) + 1
                        break
        print(m, len(jobs))
        for (i, k), c in jobs.items():
            print(i + 1, k + 1, c)


main()
