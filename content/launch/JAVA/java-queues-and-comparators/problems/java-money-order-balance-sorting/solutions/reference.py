import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    rows = sorted((data[2 * i + 2], data[2 * i + 1]) for i in range(data[0]))
    print(" ".join(str(r[1]) for r in rows))
    print(rows[0][1], rows[-1][1])


main()
