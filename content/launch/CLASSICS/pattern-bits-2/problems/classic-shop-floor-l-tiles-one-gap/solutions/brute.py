import sys


SHAPES = [((0, 1), (1, 0)), ((0, 1), (1, 1)), ((1, 0), (1, 1)), ((1, 0), (1, -1))]


def main():
    k, r, c = map(int, sys.stdin.read().split())
    side = 1 << k
    board = [-1] * (side * side)
    board[(r - 1) * side + c - 1] = 0
    stack = []
    shape = 0
    while True:
        first = 0
        while first < side * side and board[first] != -1:
            first += 1
        if first == side * side:
            break
        row, col = divmod(first, side)
        placed = False
        while shape < 4 and not placed:
            cells = [first]
            for down, across in SHAPES[shape]:
                if row + down < side and 0 <= col + across < side and board[first + down * side + across] == -1:
                    cells.append(first + down * side + across)
            if len(cells) == 3:
                placed = True
                for cell in cells:
                    board[cell] = len(stack) + 1
                stack.append((cells, shape))
            else:
                shape += 1
        if placed:
            shape = 0
        else:
            cells, shape = stack.pop()
            for cell in cells:
                board[cell] = -1
            shape += 1
    for row in range(side):
        print(*board[row * side:(row + 1) * side])


main()
