import sys


def serve_counts(grid, r, c, t):
    # r, c (from 1) and t are lists of length k. Return a list of k counts.
    R, C, k = len(grid), len(grid[0]), len(t)
    owner = [-1] * (R * C)
    when = [0] * (R * C)
    count = [0] * k
    t = [0] * k
    order = sorted(range(k), key=lambda i: t[i])
    front = []
    now, p = 0, 0
    while front or p < k:
        if not front:
            now = t[order[p]]
            while p < k and t[order[p]] == now:
                i = order[p]
                cell = (r[i] - 1) * C + c[i] - 1
                if owner[cell] < 0:
                    owner[cell], when[cell] = i, now
                    front.append(cell)
                p += 1
            continue
        nxt = []
        for cell in front:
            me = owner[cell]
            count[me] += 1  # viz: take
            a, b = divmod(cell, C)
            for x, y in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):
                if 0 <= x < R and 0 <= y < C and grid[x][y] == ".":
                    v = x * C + y
                    if owner[v] < 0:
                        owner[v], when[v] = me, now + 1
                        nxt.append(v)
                    elif when[v] == now + 1 and me < owner[v]:
                        owner[v] = me
        now += 1
        while p < k and t[order[p]] == now:
            i = order[p]
            v = (r[i] - 1) * C + c[i] - 1
            if owner[v] < 0:
                owner[v], when[v] = i, now
                nxt.append(v)
            elif when[v] == now and i < owner[v]:
                owner[v] = i
            p += 1
        front = nxt
    return count


def main():
    data = sys.stdin.read().split()
    R, C, k = int(data[0]), int(data[1]), int(data[2])
    grid = data[3:3 + R]
    rest = [int(x) for x in data[3 + R:]]
    print(*serve_counts(grid, rest[0::3], rest[1::3], rest[2::3]))


main()
