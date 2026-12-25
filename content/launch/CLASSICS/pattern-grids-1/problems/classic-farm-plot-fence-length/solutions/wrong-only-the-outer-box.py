import sys


def fence_length(land):
    # Return the total length of fence around the field squares.
    cells = [(i, j) for i, line in enumerate(land) for j, v in enumerate(line) if v]
    if not cells:
        return 0
    down = [i for i, j in cells]
    side = [j for i, j in cells]
    return 2 * (max(down) - min(down) + 1 + max(side) - min(side) + 1)
    total = 0
    for i, line in enumerate(land):
        for j, v in enumerate(line):
            if v == 0:
                continue
            total += 4  # viz: field
            if i > 0 and land[i - 1][j] == 1:
                total -= 2
            if j > 0 and line[j - 1] == 1:
                total -= 2
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    rows, cols = data[0], data[1]
    land = [data[2 + i * cols:2 + (i + 1) * cols] for i in range(rows)]
    print(fence_length(land))


main()
