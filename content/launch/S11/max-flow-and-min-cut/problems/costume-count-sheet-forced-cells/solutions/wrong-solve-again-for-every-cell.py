import sys


def max_flow(n, res, s, t):
    total = 0
    while True:
        level = [-1] * n
        level[s] = 0
        queue = [s]
        for u in queue:
            row = res[u]
            for v in range(n):
                if row[v] > 0 and level[v] < 0:
                    level[v] = level[u] + 1
                    queue.append(v)
        if level[t] < 0:
            return total
        at = [0] * n

        def push(u, limit):
            if u == t:
                return limit
            row = res[u]
            while at[u] < n:
                v = at[u]
                if row[v] > 0 and level[v] == level[u] + 1:
                    got = push(v, min(limit, row[v]))
                    if got:
                        row[v] -= got
                        res[v][u] += got
                        return got
                at[u] += 1
            return 0

        while True:
            got = push(s, 10**9)
            if not got:
                break
            total += got


def fixed_cells(r, c, row_need, col_need, cap):
    # Return r lists of c numbers (-1 where fillings differ), or [] if there is no filling.
    n = r + c + 2
    s, t = 0, n - 1
    res = [[0] * n for _ in range(n)]
    for i in range(r):
        res[s][1 + i] = row_need[i]
        for j in range(c):
            res[1 + i][1 + r + j] = cap[i][j]
    for j in range(c):
        res[1 + r + j][t] = col_need[j]
    total = sum(row_need)
    if total != sum(col_need) or max_flow(n, res, s, t) != total:
        return []
    x = [[res[1 + r + j][1 + i] for j in range(c)] for i in range(r)]
    up = [[j for j in range(c) if x[i][j] < cap[i][j]] for i in range(r)]
    down = [[i for i in range(r) if x[i][j] > 0] for j in range(c)]

    def can_raise(a, b):
        # path from kind b back to shelf a, not over the arc b -> a itself
        seen_row = [False] * r
        seen_col = [False] * c
        seen_col[b] = True
        stack = [b]
        while stack:
            j = stack.pop()
            for i in down[j]:
                if seen_row[i] or (j == b and i == a):
                    continue
                if i == a:
                    return True
                seen_row[i] = True
                for k in up[i]:
                    if not seen_col[k]:
                        seen_col[k] = True
                        stack.append(k)
        return False

    def can_lower(a, b):
        # path from shelf a to kind b, not over the arc a -> b itself
        seen_row = [False] * r
        seen_col = [False] * c
        seen_row[a] = True
        stack = [a]
        while stack:
            i = stack.pop()
            for j in up[i]:
                if seen_col[j] or (i == a and j == b):
                    continue
                if j == b:
                    return True
                seen_col[j] = True
                for k in down[j]:
                    if not seen_row[k]:
                        seen_row[k] = True
                        stack.append(k)
        return False

    def possible(a, b, low, high):
        g = [[0] * n for _ in range(n)]
        need_r = row_need[:]
        need_c = col_need[:]
        need_r[a] -= low
        need_c[b] -= low
        if low > high or need_r[a] < 0 or need_c[b] < 0:
            return False
        for i in range(r):
            g[s][1 + i] = need_r[i]
            for j in range(c):
                g[1 + i][1 + r + j] = cap[i][j]
        g[1 + a][1 + r + b] = high - low
        for j in range(c):
            g[1 + r + j][t] = need_c[j]
        return max_flow(n, g, s, t) == sum(need_r)

    answer = [row[:] for row in x]
    for i in range(r):
        for j in range(c):
            less = possible(i, j, 0, x[i][j] - 1)
            more = possible(i, j, x[i][j] + 1, cap[i][j])
            if less or more:
                answer[i][j] = -1
    return answer


def main():
    d = list(map(int, sys.stdin.read().split()))
    r, c = d[0], d[1]
    rn = d[2:2 + r]
    cn = d[2 + r:2 + r + c]
    cap = [d[2 + r + c + i * c:2 + r + c + (i + 1) * c] for i in range(r)]
    answer = fixed_cells(r, c, rn, cn, cap)
    if not answer:
        print("NO")
    for row in answer:
        print(*row)


main()
