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


def cheapest_shoot(n, h, s, e, x):
    last, paid = [], 0
    for start, end, at in sorted(zip(s, e, x)):
        near = min(((abs(last[k][1] - at), k) for k in range(len(last)) if last[k][0] + abs(last[k][1] - at) <= start), default=None)
        if near is not None and near[0] <= h:
            paid += near[0]
            last[near[1]] = (end, at)
        else:
            paid += h
            last.append((end, at))
    return paid
    blocked = 10**9
    a = []
    for j in range(n):
        row = []
        for i in range(n):
            walk = abs(x[i] - x[j])
            row.append(walk if e[i] + walk <= s[j] else blocked)
        a.append(row + [h] * n)
    u, v, p = hungarian(n, 2 * n, a)
    total = 0
    for j in range(1, 2 * n + 1):
        if p[j]:
            total += a[p[j] - 1][j - 1]  # viz: link
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, h = data[0], data[1]
    print(cheapest_shoot(n, h, data[2::3], data[3::3], data[4::3]))


main()
