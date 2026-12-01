import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[int(v) for v in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
    row_min = [0] * n   # lowest rent of every lane (row)
    col_max = [0] * m   # highest rent of every column
    # Pass 1: the lowest rent of every lane.
    for i in range(n):
        row_min[i] = min(g[i])   # viz: rowmin
    # Pass 2: the highest rent of every column.
    for j in range(m):
        best = g[0][j]
        for i in range(1, n):
            best = max(best, g[i][j])
        col_max[j] = best   # viz: colmax
    # Pass 3: a stall is fair when its rent is both its lane's minimum and its column's maximum.
    out = []
    for i in range(n):
        for j in range(m):
            if g[i][j] == row_min[i] and g[i][j] == col_max[j]:
                out.append(f"{i + 1} {j + 1}")   # viz: found
    if not out:
        out.append("NONE")
    sys.stdout.write("\n".join(out) + "\n")


main()
