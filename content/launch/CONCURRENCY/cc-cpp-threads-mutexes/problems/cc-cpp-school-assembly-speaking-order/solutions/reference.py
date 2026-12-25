import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n = data[at]
        at += 1
        roll = [0] * n
        for _ in range(n):
            roll[data[at]] = data[at + 1]
            at += 2
        print(*roll)


main()
