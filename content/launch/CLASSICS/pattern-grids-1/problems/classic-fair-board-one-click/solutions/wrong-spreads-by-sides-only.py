import sys


def open_cell(board, r, c):
    # board is a list of strings. Return the board after the tap, as a list of strings.
    rows, cols = len(board), len(board[0])
    grid = [list(line) for line in board]
    if grid[r][c] == "*":
        grid[r][c] = "X"
        return ["".join(line) for line in grid]
    listed = [[0] * cols for _ in range(rows)]
    listed[r][c] = 1
    todo = [(r, c)]
    while todo:
        i, j = todo.pop()  # viz: open
        near = []
        crackers = 0
        for a in range(max(i - 1, 0), min(i + 2, rows)):
            for b in range(max(j - 1, 0), min(j + 2, cols)):
                if grid[a][b] == "*":
                    crackers += 1
                elif not listed[a][b]:
                    near.append((a, b))
        grid[i][j] = str(crackers)
        if crackers == 0:
            for a, b in near:
                if a != i and b != j:
                    continue
                listed[a][b] = 1
                todo.append((a, b))
    return ["".join(line) for line in grid]


def main():
    data = sys.stdin.read().split()
    rows = int(data[0])
    r, c = int(data[2 + rows]), int(data[3 + rows])
    print("\n".join(open_cell(data[2:2 + rows], r, c)))


main()
