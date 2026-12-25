import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    rows = [data[1:1 + n], data[1 + n:]]
    best = 0
    for at in (0, 1):
        total = 0
        for i in range(n):
            if rows[1 - at][i] > rows[at][i]:
                at = 1 - at
            else:
                total += rows[at][i]
        best = max(best, total)
    print(best)


main()
