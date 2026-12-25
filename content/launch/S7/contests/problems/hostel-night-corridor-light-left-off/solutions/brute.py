import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    g = data[2:]
    total = 0
    stack = [(0, 0, 0)]
    while stack:
        i, j, seen = stack.pop()
        if i >= r or j >= c or g[i][j] == "#":
            continue
        seen += g[i][j] == "S"
        if i == r - 1 and j == c - 1:
            total += seen % 2 == 0
            continue
        stack.append((i + 1, j, seen))
        stack.append((i, j + 1, seen))
    print(total % 1000000007)


main()
