import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    grid = data[2:]
    worst, answer = -1, (0, 0, 0)
    for i in range(r):
        for j in range(c):
            if grid[i][j] != ".":
                continue
            seen = {(i, j)}
            front = [(i, j)]
            steps, found = 0, -1
            while front and found < 0:
                steps += 1
                later = []
                for x, y in front:
                    for u, v in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                        if 0 <= u < r and 0 <= v < c and grid[u][v] != "#" and (u, v) not in seen:
                            seen.add((u, v))
                            later.append((u, v))
                            if grid[u][v] == "H":
                                found = steps
                front = later
            value = found if found >= 0 else 10**9
            if value > worst:
                worst, answer = value, (i + 1, j + 1, found)
    print(*answer)


main()
