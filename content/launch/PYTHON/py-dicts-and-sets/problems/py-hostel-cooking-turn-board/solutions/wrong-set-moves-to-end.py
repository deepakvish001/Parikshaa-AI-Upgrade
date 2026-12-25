import sys


def apply_change(board, change):
    kind, name = change[0], change[1]
    if kind == "set":
        board.pop(name, None)
        board[name] = change[2]
    elif kind == "drop":
        board.pop(name, None)
    elif name in board:
        board[name] = board.pop(name)


def board_lines(board):
    return [f"{name}={points}" for name, points in board.items()]


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    board = {}
    for i in range(1, q + 1):
        change = lines[i].split()
        if change[0] == "show":
            print(" ".join(board_lines(board)) or "empty")
            continue
        if change[0] == "set":
            change[2] = int(change[2])
        apply_change(board, change)


main()
