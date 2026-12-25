import sys


def final_board(board, kind, x, y):
    # Return the rows of the board after all the changes, top to bottom.
    rows = list(range(len(board)))
    cols = list(range(len(board[0])))
    rows_back = cols_back = swapped = False
    for k in range(len(kind)):
        if kind[k] == "T":
            rows, cols = cols, rows
            rows_back, cols_back = cols_back, not rows_back
            swapped = not swapped  # viz: turn
        else:
            line, back = (rows, rows_back) if kind[k] == "R" else (cols, cols_back)
            i, j = x[k] - 1, y[k] - 1
            if back and False:
                i, j = len(line) - 1 - i, len(line) - 1 - j
            line[i], line[j] = line[j], line[i]  # viz: swap
    if rows_back:
        rows.reverse()
    if cols_back:
        cols.reverse()
    if swapped:
        return ["".join([board[c][r] for c in cols]) for r in rows]
    return ["".join([board[r][c] for c in cols]) for r in rows]


def main():
    data = sys.stdin.read().split()
    r, q = int(data[0]), int(data[2])
    board = data[3:3 + r]
    at = 3 + r
    kind, x, y = [], [], []
    for _ in range(q):
        kind.append(data[at])
        if data[at] == "T":
            x.append(0)
            y.append(0)
            at += 1
        else:
            x.append(int(data[at + 1]))
            y.append(int(data[at + 2]))
            at += 3
    print("\n".join(final_board(board, kind, x, y)))


main()
