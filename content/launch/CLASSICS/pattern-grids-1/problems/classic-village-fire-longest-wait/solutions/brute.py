import sys


def main():
    data = sys.stdin.read().split()
    rows, cols = int(data[0]), int(data[1])
    grid = data[2:]
    land = {(i, j) for i in range(rows) for j in range(cols) if grid[i][j] != "#"}
    mark = {grid[i][j]: (i, j) for i, j in land if grid[i][j] in "SE"}

    def near(cells):
        out = set(cells)
        for i, j in cells:
            for to in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                if to in land:
                    out.add(to)
        return out

    def escapes(wait):
        fire = {(i, j) for i, j in land if grid[i][j] == "F"}
        for _ in range(wait):
            fire = near(fire)
        if mark["S"] in fire:
            return False
        people = {mark["S"]}
        for _ in range(rows * cols + 2):
            moved = near(people) - fire
            if mark["E"] in moved:
                return True
            fire = near(fire)
            people = moved - fire
        return False

    wait = 0
    while wait <= rows * cols and escapes(wait):
        wait += 1
    print(10**9 if wait > rows * cols else wait - 1)


main()
