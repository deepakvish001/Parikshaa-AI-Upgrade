import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    for i in range(t):
        r, c, k = (int(x) for x in data[1 + 3 * i:4 + 3 * i])
        grid = [[(row * c + col) % k for col in range(c)] for row in range(r)]
        pairs = 0
        for row in range(r):
            for col in range(c):
                if col + 1 < c and grid[row][col] == grid[row][col + 1]:
                    pairs += 1
                if row + 1 < r and grid[row][col] == grid[row + 1][col]:
                    pairs += 1
        print(pairs)


main()
