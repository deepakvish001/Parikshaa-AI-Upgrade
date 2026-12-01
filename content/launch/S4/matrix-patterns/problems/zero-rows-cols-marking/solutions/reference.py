import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [[int(t) for t in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
    # Answer 2 questions first, before any cell changes: does row 0 / column 0 hold an original 0?
    row0 = 1 if 0 in a[0] else 0
    first_col = [r[0] for r in a]
    col0 = 1 if 0 in first_col else 0  # viz: flags
    # Use row 0 and column 0 as the notebook: an original 0 at (i, j) marks a[i][0] and a[0][j].
    for i in range(1, n):
        row = a[i]
        for j in range(1, m):
            if row[j] == 0:
                row[0] = 0
                a[0][j] = 0  # viz: mark
    # Clear the marked rows and columns, but leave row 0 and column 0 for last: they hold the marks.
    for i in range(1, n):
        if a[i][0] == 0:
            a[i] = [0] * m  # viz: row
    for j in range(1, m):
        if a[0][j] == 0:  # viz: col
            for i in range(1, n):
                a[i][j] = 0
    if row0:
        a[0] = [0] * m  # viz: top
    if col0:  # viz: left
        for i in range(n):
            a[i][0] = 0
    sys.stdout.write("\n".join(" ".join(map(str, r)) for r in a) + "\n")


main()
