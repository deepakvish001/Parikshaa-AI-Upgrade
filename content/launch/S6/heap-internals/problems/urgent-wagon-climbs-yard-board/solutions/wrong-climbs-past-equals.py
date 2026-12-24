import sys


def add_wagon(board, x):
    # board[0] is slot 1. Add x to the board and return its slot number.
    board.append(x)
    i = len(board) - 1
    while i > 0 and board[(i - 1) // 2] >= board[i]:
        above = (i - 1) // 2
        board[i], board[above] = board[above], board[i]  # viz: swap
        i = above  # viz: at
    return i + 1


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    board = data[2:]
    print(add_wagon(board, data[1]))
    print(*board)


main()
