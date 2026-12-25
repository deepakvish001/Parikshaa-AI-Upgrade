import sys


def pave_floor(k, r, c):
    # Return the floor as a list of 2^k rows; r and c start at 1.
    side = 1 << k
    board = [[0] * side for _ in range(side)]
    number = 0

    def fill(top, left, size, hole_row, hole_col):
        nonlocal number
        if size == 1:
            return
        number += 1  # viz: piece
        mine = number
        half = size // 2
        for down in (0, 1):
            for across in (0, 1):
                quarter_top = top + down * half
                quarter_left = left + across * half
                if quarter_top <= hole_row < quarter_top + half and quarter_left <= hole_col < quarter_left + half:
                    fill(quarter_top, quarter_left, half, hole_row, hole_col)
                else:
                    row = top + half - 1 + down
                    col = left + half - 1 + across
                    board[row][col] = mine
                    fill(quarter_top, quarter_left, half, row, col)

    fill(0, 0, side, r - 1, c - 1)
    return board


def main():
    k, r, c = map(int, sys.stdin.read().split())
    for row in pave_floor(k, r, c):
        print(*row)


main()
