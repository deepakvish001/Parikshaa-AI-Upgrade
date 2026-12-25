import sys


def fence_length(land):
    # Return the total length of fence around the field squares.
    cells = [(i, j) for i, line in enumerate(land) for j, v in enumerate(line) if v]
    keep = set(cells[:1])
    todo = cells[:1]
    while todo:
        a, b = todo.pop()
        for x, y in ((a - 1, b), (a + 1, b), (a, b - 1), (a, b + 1)):
            if 0 <= x < len(land) and 0 <= y < len(land[0]) and land[x][y] and (x, y) not in keep:
                keep.add((x, y))
                todo.append((x, y))
    land = [[1 if (i, j) in keep else 0 for j in range(len(land[0]))] for i in range(len(land))]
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
