import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    g = [data[2 + r * m:2 + (r + 1) * m] for r in range(n)]
    total = 0
    for r in range(n):
        for c in range(m):
            if g[r][c] == 0:
                continue
            clear = True
            for a in range(r):
                for b in range(max(0, c - 1), min(m, c + 2)):
                    if g[a][b] >= g[r][c]:
                        clear = False
            total += clear
    print(total)


main()
