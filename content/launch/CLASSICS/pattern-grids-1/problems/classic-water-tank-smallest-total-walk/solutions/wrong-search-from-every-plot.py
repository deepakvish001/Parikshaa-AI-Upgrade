import sys


def main():
    data = sys.stdin.read().split()
    rows, cols = int(data[0]), int(data[1])
    grid = data[2:]
    houses = sum(row.count("H") for row in grid)
    best = -1
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != ".":
                continue
            seen = {(r, c): 0}
            queue = [(r, c)]
            total, found = 0, 0
            for i, j in queue:
                for to in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                    x, y = to
                    if not (0 <= x < rows and 0 <= y < cols) or to in seen or grid[x][y] == "#":
                        continue
                    seen[to] = seen[(i, j)] + 1
                    if grid[x][y] == "H":
                        total += seen[to]
                        found += 1
                    else:
                        queue.append(to)
            if found == houses and (best < 0 or total < best):
                best = total
    print(best)


main()
