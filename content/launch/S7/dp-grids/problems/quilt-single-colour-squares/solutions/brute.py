import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    g = data[2:2 + n]
    total = 0
    for i in range(n):
        for j in range(m):
            for k in range(1, min(n - i, m - j) + 1):
                colours = {g[r][c] for r in range(i, i + k) for c in range(j, j + k)}
                if len(colours) == 1:
                    total += 1
    print(total)


main()
