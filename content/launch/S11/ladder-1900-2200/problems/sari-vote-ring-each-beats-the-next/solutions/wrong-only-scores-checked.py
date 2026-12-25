import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    beat = data[1:]
    if any(row.count("1") in (0, n - 1) for row in beat):
        print(-1)
        return
    print(*range(1, n + 1))


main()
