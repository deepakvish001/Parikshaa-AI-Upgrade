import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(max(sum(data[1:1 + n]), sum(data[1 + n:])))


main()
