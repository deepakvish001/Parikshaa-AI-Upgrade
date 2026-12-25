import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    L, a = data[1], data[2:]
    rises = sum(max(0, y - x) for x, y in zip([0] + a, a))
    print(max(rises, (sum(a) + L - 1) // L))


main()
