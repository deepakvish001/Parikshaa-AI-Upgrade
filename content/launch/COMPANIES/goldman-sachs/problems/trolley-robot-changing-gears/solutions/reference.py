import sys


def fewest_moves(grid, gears):
    rows, cols, k = len(grid), len(grid[0]), len(gears)
    start = "".join(grid).index("S")
    seen = bytearray(rows * cols * k)
    seen[start * k] = 1
    frontier = [start]
    moves = 0
    while frontier:
        step = gears[moves % k]
        moves += 1  # viz: round
        phase = moves % k
        found = []
        for cell in frontier:
            r, c = divmod(cell, cols)
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r, c
                for _ in range(step):
                    nr += dr
                    nc += dc
                    if not (0 <= nr < rows and 0 <= nc < cols) or grid[nr][nc] == "#":
                        break
                else:
                    if grid[nr][nc] == "T":
                        return moves
                    to = nr * cols + nc
                    if not seen[to * k + phase]:
                        seen[to * k + phase] = 1
                        found.append(to)
        frontier = found
    return -1


def main():
    data = sys.stdin.read().split()
    k = int(data[2])
    gears = [int(x) for x in data[3:3 + k]]
    print(fewest_moves(data[3 + k:], gears))


main()
