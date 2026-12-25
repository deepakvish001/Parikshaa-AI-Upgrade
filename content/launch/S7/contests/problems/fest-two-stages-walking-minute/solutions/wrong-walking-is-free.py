import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(sum(max(x, y) for x, y in zip(data[1:1 + n], data[1 + n:])))


main()
