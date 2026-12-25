import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    size = 3 * n
    wall = [[False] * size for _ in range(size)]
    for r in range(n):
        for c in range(n):
            for k in range(3):
                if data[1 + r][c] == "\\":
                    wall[3 * r + k][3 * c + k] = True
                if data[1 + r][c] == "/":
                    wall[3 * r + k][3 * c + 2 - k] = True
    pieces = 0
    for r in range(size):
        for c in range(size):
            if wall[r][c]:
                continue
            pieces += 1
            stack = [(r, c)]
            wall[r][c] = True
            while stack:
                x, y = stack.pop()
                for a, b in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= a < size and 0 <= b < size and not wall[a][b]:
                        wall[a][b] = True
                        stack.append((a, b))
    print(pieces)


main()
