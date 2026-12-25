import sys


def biggest_plus(wall):
    # wall is a list of strings. Return (tiles, row, column), rows and columns from 1.
    r, c = len(wall), len(wall[0])
    size = [[0] * c for _ in range(r)]
    for i in range(r):
        line, out = wall[i], size[i]
        run = 0
        for j in range(c):
            run = run + 1 if line[j] == "." else 0
            out[j] = run
        run = 0
        for j in range(c - 1, -1, -1):
            run = run + 1 if line[j] == "." else 0
            if run < out[j]:
                out[j] = run
    for j in range(c):
        for rows in (range(r), range(r - 1, -1, -1)):
            run = 0
            for i in rows:
                run = run + 1 if wall[i][j] == "." else 0
                if run < size[i][j]:
                    size[i][j] = run
    best, row, col = 0, 0, 0
    for i in range(r):
        top = max(size[i])
        if top > best:  # viz: row
            best, row, col = top, i + 1, size[i].index(top) + 1
    return (4 * best - 3 if best else 0), row, col


def main():
    data = sys.stdin.read().split()
    print(*biggest_plus(data[2:]))


main()
