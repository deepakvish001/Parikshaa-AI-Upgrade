import sys


ORDER = (0, 1, 2, 3)


def arrange(size, want, have):
    # which base line stands at each place, so that line `have` stands at `want`
    line = [i ^ ((want ^ have) & 1) for i in range(size)]
    other = line.index(have)
    line[want], line[other] = line[other], line[want]
    return line


def magic_board(n, m, r, c, x):
    # r and c start at 1. Return the board as a list of n rows.
    if m % 4:
        return [list(row) for row in zip(*magic_board(m, n, c, r, x))]
    half = n * m // 2
    big = x > half
    far = x - half - 1 if big else half - x
    pair, col = divmod(far, m)
    col = col - col % 4 + ORDER[col % 4]
    row = 2 * pair + (col % 2 if big else 1 - col % 2)
    rows = arrange(n, r - 1, row)
    cols = arrange(m, c - 1, col)
    board = [[0] * m for _ in range(n)]
    for i in range(n):
        for j in range(m):
            a, b = rows[i], cols[j]
            far = a // 2 * m + b - b % 4 + ORDER[b % 4]
            board[i][j] = half + far + 1 if (a + b) % 2 == 0 else half - far  # viz: cell
    return board


def main():
    n, m, r, c, x = map(int, sys.stdin.read().split())
    print("\n".join(" ".join(map(str, row)) for row in magic_board(n, m, r, c, x)))


main()
