import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n = data[0]
    walls = [data[1 + 4 * i:5 + 4 * i] for i in range(n)]
    lx = min(min(w[0], w[2]) for w in walls)
    ly = min(min(w[1], w[3]) for w in walls)
    width = 2 * (max(max(w[0], w[2]) for w in walls) - lx) + 3
    height = 2 * (max(max(w[1], w[3]) for w in walls) - ly) + 3
    used = [[False] * height for _ in range(width)]
    for x1, y1, x2, y2 in walls:
        for i in range(2 * (min(x1, x2) - lx) + 1, 2 * (max(x1, x2) - lx) + 2):
            for j in range(2 * (min(y1, y2) - ly) + 1, 2 * (max(y1, y2) - ly) + 2):
                used[i][j] = True
    areas = 0
    for i in range(width):
        for j in range(height):
            if used[i][j]:
                continue
            areas += 1
            used[i][j] = True
            stack = [(i, j)]
            while stack:
                a, b = stack.pop()
                for c, d in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):
                    if 0 <= c < width and 0 <= d < height and not used[c][d]:
                        used[c][d] = True
                        stack.append((c, d))
    print(areas - 1)


main()
