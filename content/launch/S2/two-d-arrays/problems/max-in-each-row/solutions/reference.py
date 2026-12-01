import sys


def first_max_index(row):
    # The column (from 0) of the biggest value in row. On a tie, the first one wins.
    best_c = 0
    for c in range(1, len(row)):
        if row[c] > row[best_c]:
            best_c = c  # viz: newmax
    return best_c


def overall_best(g, cols):
    # cols[r] is the first max column of row r. Return (row, column) of the biggest cell,
    # the first one in row-major order on a tie.
    best_r = 0
    best_c = cols[0]
    for r in range(1, len(g)):
        row = g[r]
        c = cols[r]
        if row[c] > g[best_r][best_c]:
            best_r = r
            best_c = c  # viz: newbest
    return best_r, best_c


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = []
    k = 2
    for r in range(n):
        g.append([int(x) for x in data[k:k + m]])
        k += m
    cols = []
    out = []
    for r in range(n):
        row = g[r]
        c = first_max_index(row)
        cols.append(c)  # viz: rowdone
        out.append(f"{row[c]} {c + 1}")
    best_r, best_c = overall_best(g, cols)
    out.append(f"{best_r + 1} {best_c + 1}")
    sys.stdout.write("\n".join(out) + "\n")


main()
