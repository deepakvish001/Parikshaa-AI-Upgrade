import sys


def fence_length(land):
    # Return the total length of fence around the field squares.
    total = 0
    for i, line in enumerate(land):
        for j, v in enumerate(line):
            if v == 0:
                continue
            for a, b in ((i - 1, j), (i + 1, j), (i, j - 1), (i, j + 1)):
                if 0 <= a < len(land) and 0 <= b < len(line) and land[a][b] == 0:
                    total += 1
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    rows, cols = data[0], data[1]
    land = [data[2 + i * cols:2 + (i + 1) * cols] for i in range(rows)]
    print(fence_length(land))


main()
