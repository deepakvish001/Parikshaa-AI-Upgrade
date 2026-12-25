import sys


def scrub(floor):
    # floor is a list of r strings. Return (cleaned, row, column), numbered from 1.
    grid = [list(line) for line in floor]
    r, c = len(grid), len(grid[0])
    moves = [(0, 1), (1, 0), (0, -1), (-1, 0)]
    row, col, face, side, cleaned = 0, 0, 0, 1, 1
    grid[0][0] = "o"
    while True:
        for turn in (0, side, 4 - side):
            way = (face + turn) % 4
            y, x = row + moves[way][0], col + moves[way][1]
            if 0 <= y < r and 0 <= x < c and grid[y][x] == ".":
                break
        else:
            break
        if turn:
            side = 4 - side
        row, col, face = y, x, way
        cleaned += 1
        grid[row][col] = "o"  # viz: move
    return cleaned, row + 1, col + 1


def main():
    data = sys.stdin.read().split()
    r = int(data[0])
    print(*scrub(data[2:2 + r]))


main()
