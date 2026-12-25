import sys


def marooned_patches(grid):
    r, c = len(grid), len(grid[0])
    seen = [[False] * c for _ in range(r)]
    patches, biggest = 0, 0
    for i in range(r):
        for j in range(c):
            if grid[i][j] != "." or seen[i][j]:
                continue
            seen[i][j] = True
            todo = [(i, j)]
            size, edge = 0, False
            while todo:
                a, b = todo.pop()
                size += 1
                if a == 0 or b == 0 or a == r - 1 or b == c - 1:
                    edge = True
                for x, y in ((a + i2, b + j2) for i2 in (-1, 0, 1) for j2 in (-1, 0, 1)):
                    if 0 <= x < r and 0 <= y < c and grid[x][y] == "." and not seen[x][y]:
                        seen[x][y] = True
                        todo.append((x, y))
            if not edge:
                patches += 1
                biggest = max(biggest, size)
    return patches, biggest


def main():
    data = sys.stdin.read().split()
    print(*marooned_patches(data[2:]))


main()
