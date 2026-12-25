import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, m = next(d), next(d)
    p = [next(d) for _ in range(n)]
    bay = [next(d) for _ in range(n)]
    edges = [(next(d) - 1, next(d) - 1) for _ in range(m)]
    here = {0}
    for t in range(60 * n + 1):
        if n - 1 in here:
            print(t)
            return
        after = {x for x in here if bay[x]}
        for u, v in edges:
            if u in here:
                after.add(v)
            if v in here:
                after.add(u)
        here = {x for x in after if p[x] == 0 or (t + 1) % p[x] != p[x] - 1}
        if not here:
            break
    print(-1)


main()
