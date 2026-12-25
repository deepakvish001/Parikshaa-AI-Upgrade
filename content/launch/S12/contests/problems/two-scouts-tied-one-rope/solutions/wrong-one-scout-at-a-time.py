import sys


def fewest_steps(grid, rope, asha, bilal, flag_a, flag_b):
    # grid is a list of strings; the four cells are (row, col) from 0. Return the fewest steps or -1.
    rows, cols = len(grid), len(grid[0])
    wide = cols + 2
    size = (rows + 2) * wide
    free = bytearray(size)
    row_of = [i // wide for i in range(size)]
    col_of = [i % wide for i in range(size)]
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == ".":
                free[(r + 1) * wide + c + 1] = 1

    def cell(p):
        return (p[0] + 1) * wide + p[1] + 1

    def alone(source, target, other):
        dist = {source: 0}
        line = [source]
        for x in line:
            for d in (1, -1, wide, -wide):
                y = x + d
                if y not in dist and free[y] and y != other and abs(row_of[y] - row_of[other]) + abs(col_of[y] - col_of[other]) <= rope:
                    dist[y] = dist[x] + 1
                    line.append(y)
        return dist.get(target, -1)

    a0, b0, a1, b1 = cell(asha), cell(bilal), cell(flag_a), cell(flag_b)
    found = []
    for x, y in ((alone(a0, a1, b0), alone(b0, b1, a1)), (alone(b0, b1, a0), alone(a0, a1, b1))):
        if x >= 0 and y >= 0:
            found.append(x + y)
    return min(found, default=-1)
    start = cell(asha) * size + cell(bilal)
    goal = cell(flag_a) * size + cell(flag_b)
    seen = bytearray(size * size)
    seen[start] = 1
    layer = [start]
    steps = 0
    moves = (1, -1, wide, -wide)
    while layer:
        if seen[goal]:
            return steps
        following = []
        for state in layer:
            a, b = divmod(state, size)
            for d in moves:
                for u, v in ((a + d, b), (a, b + d)):
                    if free[u] and free[v] and u != v and abs(row_of[u] - row_of[v]) + abs(col_of[u] - col_of[v]) <= rope:
                        key = u * size + v
                        if not seen[key]:
                            seen[key] = 1
                            following.append(key)
        layer = following
        steps += 1  # viz: layer
    return -1


def main():
    data = sys.stdin.read().split()
    rope = int(data[2])
    p = [int(x) - 1 for x in data[3:11]]
    grid = data[11:]
    print(fewest_steps(grid, rope, (p[0], p[1]), (p[2], p[3]), (p[4], p[5]), (p[6], p[7])))


main()
