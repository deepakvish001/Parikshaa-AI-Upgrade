import sys


def main():
    data = sys.stdin.read().split()
    r, c, q = int(data[0]), int(data[1]), int(data[2])
    grid = [list(row) for row in data[3:3 + r]]
    at = 3 + r
    for _ in range(q):
        kind = data[at]
        at += 1
        if kind == "T":
            grid = [list(column) for column in zip(*grid[::-1])]
            continue
        i, j = int(data[at]) - 1, int(data[at + 1]) - 1
        at += 2
        if kind == "R":
            grid[i], grid[j] = grid[j], grid[i]
        else:
            for row in grid:
                row[i], row[j] = row[j], row[i]
    for row in grid:
        print("".join(row))


main()
