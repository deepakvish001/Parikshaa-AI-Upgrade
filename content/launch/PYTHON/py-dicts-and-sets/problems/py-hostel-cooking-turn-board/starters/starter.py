import sys


def apply_change(board, change):
    # TODO: your code here
    pass


def board_lines(board):
    # TODO: your code here
    return []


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
