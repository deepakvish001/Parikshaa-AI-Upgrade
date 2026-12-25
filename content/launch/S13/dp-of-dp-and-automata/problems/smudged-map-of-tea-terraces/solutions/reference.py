import sys


MOD = 1000000007
FAR = 1000


def smudged_maps(m, n, grid):
    def add_column(table, mask):
        # table[i * m + j] is the walk from row i to row j inside the columns read so far
        cells = [i for i in range(m) if mask >> i & 1]
        fresh = [FAR] * (m * m)
        for i in cells:
            for j in cells:
                fresh[i * m + j] = 0 if i == j else min(FAR, table[i * m + j] + 2)
        for up in cells:
            down = up + 1
            if down < m and mask >> down & 1 and fresh[up * m + down] > 1:
                # a new step between two neighbours of the new column
                to_up = [fresh[i * m + up] for i in range(m)]
                to_down = [fresh[i * m + down] for i in range(m)]
                for i in cells:
                    for j in cells:
                        way = 1 + min(to_up[i] + to_down[j], to_down[i] + to_up[j])
                        if way < fresh[i * m + j]:
                            fresh[i * m + j] = way
        return tuple(fresh)

    known = {}
    ways = {tuple([FAR] * (m * m)): 1}
    for c in range(n - 1, -1, -1):
        masks = [0]
        for r in range(m):
            if grid[r][c] == ".":
                masks = [x | 1 << r for x in masks]
            elif grid[r][c] == "?":
                masks += [x | 1 << r for x in masks]
        after = {}
        for table, count in ways.items():
            if table not in known:
                known[table] = {}
            steps = known[table]
            for mask in masks:
                if mask not in steps:
                    steps[mask] = add_column(table, mask)
                to = steps[mask]
                after[to] = after.get(to, 0) + count
        ways = {table: count % MOD for table, count in after.items()}  # viz: column

    good = total = 0
    for table, count in ways.items():
        length = table[m - 1]
        if length < FAR:
            good += count
            total += count * length
    return good % MOD, total % MOD


def main():
    data = sys.stdin.read().split()
    m, n = int(data[0]), int(data[1])
    print(*smudged_maps(m, n, data[2:2 + m]))


main()
