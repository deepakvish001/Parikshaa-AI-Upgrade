import sys


def main():
    k, r, c = map(int, sys.stdin.read().split())
    side = 1 << k
    board = [[-1] * side for _ in range(side)]
    board[r - 1][c - 1] = 0
    number = 0
    shapes = [((0, 1), (1, 0)), ((0, 1), (1, 1)), ((1, 0), (1, 1)), ((1, 0), (1, -1))]
    for row in range(side):
        for col in range(side):
            if board[row][col] != -1:
                continue
            for shape in shapes:
                cells = [(row + a, col + b) for a, b in shape]
                if all(x < side and 0 <= y < side and board[x][y] == -1 for x, y in cells):
                    number += 1
                    for x, y in cells + [(row, col)]:
                        board[x][y] = number
                    break
    for line in board:
        print(*line)


main()
