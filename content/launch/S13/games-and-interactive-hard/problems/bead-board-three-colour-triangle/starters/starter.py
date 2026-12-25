import sys


board = []
asked = 0


def ask(r, c):
    # the colour of the bead in row r, column c
    global asked
    if asked == 3 * len(board) + 10:
        print("Too many questions")
        sys.exit(0)
    asked += 1
    return board[r - 1][c - 1]


def find_triangle(n):
    # Return (r, c, t). Call ask(r, c) at most 3n + 10 times.
    # TODO: your code here
    return 0, 0, 0


def main():
    data = sys.stdin.read().split()
    board.extend(data[1:])
    print(*find_triangle(int(data[0])))


main()
