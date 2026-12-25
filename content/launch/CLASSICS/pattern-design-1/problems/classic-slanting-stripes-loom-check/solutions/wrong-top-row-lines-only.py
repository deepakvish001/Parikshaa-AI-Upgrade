import sys


def is_striped(r, c, grid):
    # grid has r rows of c colours. Return True or False.
    for s in range(c):
        for i in range(1, min(r, c - s)):
            if grid[i][s + i] != grid[0][s]:
                return False
    return True


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    grid = [[int(x) for x in data[2 + i * c:2 + (i + 1) * c]] for i in range(r)]
    print("YES" if is_striped(r, c, grid) else "NO")


main()
