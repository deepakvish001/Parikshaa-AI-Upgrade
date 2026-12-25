import sys


def is_striped(r, c, grid):
    # grid has r rows of c colours. Return True or False.
    n = min(r, c)
    for i in range(1, n):
        above, row = grid[i - 1], grid[i]
        for j in range(1, n):
            same = row[j] == above[j - 1]  # viz: look
            if not same:
                return False
    return True


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    grid = [[int(x) for x in data[2 + i * c:2 + (i + 1) * c]] for i in range(r)]
    print("YES" if is_striped(r, c, grid) else "NO")


main()
