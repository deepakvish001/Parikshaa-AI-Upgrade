import sys


def main():
    data = iter(int(x) for x in sys.stdin.read().split())
    r, c = next(data), next(data)
    white = [[next(data) for _ in range(c)] for _ in range(r)]
    red = [[next(data) for _ in range(c)] for _ in range(r)]
    across = [[next(data) for _ in range(c - 1)] for _ in range(r)]
    down = [[next(data) for _ in range(c)] for _ in range(r - 1)]
    best = 0
    for mask in range(1 << (r * c)):
        colour = [[mask >> (i * c + j) & 1 for j in range(c)] for i in range(r)]
        total = 0
        for i in range(r):
            for j in range(c):
                total += red[i][j] if colour[i][j] else white[i][j]
                if j + 1 < c and colour[i][j] != colour[i][j + 1]:
                    total += across[i][j]
                if i + 1 < r and colour[i][j] != colour[i + 1][j]:
                    total += down[i][j]
        best = max(best, total)
    print(best)


main()
