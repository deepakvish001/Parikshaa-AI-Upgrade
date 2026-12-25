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


def cheapest_rooms(n, m, f, cap, d):
    places = [j for j in range(m) for _ in range(cap[j])]
    if len(places) < n:
        return -1
    u, v, p = hungarian(n, len(places), [[d[i][j] + f[j] // cap[j] for j in places] for i in range(n)])
    used = [(p[c], places[c - 1]) for c in range(1, len(places) + 1) if p[c]]
    return sum(d[i - 1][j] for i, j in used) + sum(f[j] for j in {j for i, j in used})
    best = -1
    for mask in range(1, 1 << m):
        rent, places = 0, []
        for j in range(m):
            if mask >> j & 1:
                rent += f[j]
                places += [j] * cap[j]
        if len(places) < n:
            continue
        a = [[d[i][j] for j in places] for i in range(n)]
        u, v, p = hungarian(n, len(places), a)
        total = rent - v[0]  # viz: tried
        if best < 0 or total < best:
            best = total
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    f = data[2:2 + m]
    cap = data[2 + m:2 + 2 * m]
    d = [data[2 + 2 * m + i * m: 2 + 2 * m + (i + 1) * m] for i in range(n)]
    print(cheapest_rooms(n, m, f, cap, d))


main()
