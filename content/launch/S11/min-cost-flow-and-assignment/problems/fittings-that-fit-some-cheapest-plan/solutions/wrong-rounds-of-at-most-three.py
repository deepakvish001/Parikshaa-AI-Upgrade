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


def fitting_pairs(n, cost):
    u, v, p = hungarian(n, n, cost)
    holder = [p[j + 1] - 1 for j in range(n)]
    tight = [[cost[i][j] == u[i + 1] + v[j + 1] for j in range(n)] for i in range(n)]
    reach = []
    for start in range(n):
        seen = [False] * n
        seen[start] = True
        stack = [start]
        while stack:
            i = stack.pop()
            for j in range(n):
                k = holder[j]
                if tight[i][j] and not seen[k]:
                    seen[k] = True
                    stack.append(k)
        reach.append(seen)
    count = 0
    for i in range(n):
        for j in range(n):
            k = holder[j]
            arrow = lambda x, y: any(tight[x][z] and holder[z] == y for z in range(n))
            if tight[i][j] and (k == i or arrow(k, i) or any(arrow(k, x) and arrow(x, i) for x in range(n))):
                count += 1  # viz: pair
    return count


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    cost = [data[1 + i * n: 1 + (i + 1) * n] for i in range(n)]
    print(fitting_pairs(n, cost))


main()
