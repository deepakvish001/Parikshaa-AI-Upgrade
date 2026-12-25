import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, t = data[:3]
    rows = [data[3 + i * m:3 + (i + 1) * m] for i in range(n)]
    for x in range(n):
        beaten = 0
        for y in range(n):
            better = 0
            for month in range(m):
                if rows[x][month] < rows[y][month]:
                    better += 1
            if better >= t:
                beaten += 1
        print(beaten)


main()
