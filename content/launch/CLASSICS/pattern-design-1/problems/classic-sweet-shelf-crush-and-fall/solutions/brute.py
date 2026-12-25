import sys


def main():
    data = sys.stdin.read().split()
    height, width = int(data[0]), int(data[1])
    grid = [list(row) for row in data[2:2 + height]]
    while True:
        marked = []
        for i in range(height):
            for j in range(width):
                if grid[i][j] == ".":
                    continue
                for di, dj in ((0, 1), (1, 0)):
                    three = [(i + di * t, j + dj * t) for t in range(3)]
                    if all(x < height and y < width and grid[x][y] == grid[i][j] for x, y in three):
                        marked += three
        if not marked:
            break
        for x, y in marked:
            grid[x][y] = "."
        moved = True
        while moved:
            moved = False
            for i in range(height - 1):
                for j in range(width):
                    if grid[i][j] != "." and grid[i + 1][j] == ".":
                        grid[i][j], grid[i + 1][j] = ".", grid[i][j]
                        moved = True
    for row in grid:
        print("".join(row))


main()
