import sys


def hungarian(n, m, a):
    # n rows <= m columns. Returns potentials u, v and p[column] = row, all 1-indexed.
    far = 10**18
    u, v = [0] * (n + 1), [0] * (m + 1)
    p, way = [0] * (m + 1), [0] * (m + 1)
    for i in range(1, n + 1):
        p[0], j0 = i, 0
        low, used = [far] * (m + 1), [False] * (m + 1)
        while True:
            used[j0] = True
            i0, delta, j1 = p[j0], far, 0
            row, ui = a[i0 - 1], u[i0]
            for j in range(1, m + 1):
                if not used[j]:
                    cur = row[j - 1] - ui - v[j]
                    if cur < low[j]:
                        low[j], way[j] = cur, j0
                    if low[j] < delta:
                        delta, j1 = low[j], j
            for j in range(m + 1):
                if used[j]:
                    u[p[j]] += delta
                    v[j] -= delta
                else:
                    low[j] -= delta
            j0 = j1
            if p[j0] == 0:
                break
        while j0:
            j1 = way[j0]
            p[j0] = p[j1]
            j0 = j1
    return u, v, p


def least_overtime(n, k, t):
    limits = sorted({0} | {x for row in t for x in row})
    best = 10**9
    for at, limit in enumerate(limits):
        a = [[x if x <= limit else 10**6 for x in row] for row in t]
        u, v, p = hungarian(n, n, a)
        if -v[0] < 10**6:
            best = sum(sorted((t[p[j] - 1][j - 1] for j in range(1, n + 1)), reverse=True)[:k])
            break
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    t = [data[2 + i * n: 2 + (i + 1) * n] for i in range(n)]
    print(least_overtime(n, k, t))


main()
