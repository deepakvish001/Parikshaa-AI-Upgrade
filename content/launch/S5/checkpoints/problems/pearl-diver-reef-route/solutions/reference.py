import sys


def most_pearls(reef, t):
    # reef is a list of strings. Return the most pearls, or -1.
    rows, cols = len(reef), len(reef[0])
    used = [[False] * cols for _ in range(rows)]
    best = -1

    def swim(i, j, left, got):
        nonlocal best
        got += int(reef[i][j])  # viz: swim
        if i == rows - 1 and j == cols - 1:
            best = max(best, got)
            return
        used[i][j] = True
        for a, b in ((i, j + 1), (i + 1, j), (i, j - 1), (i - 1, j)):
            if 0 <= a < rows and 0 <= b < cols and not used[a][b] and reef[a][b] != "#":
                if rows - 1 - a + cols - 1 - b <= left - 1:
                    swim(a, b, left - 1, got)
        used[i][j] = False

    if rows - 1 + cols - 1 <= t:
        swim(0, 0, t, 0)
    return best


def main():
    data = sys.stdin.read().split()
    t = int(data[2])
    print(most_pearls(data[3:], t))


main()
