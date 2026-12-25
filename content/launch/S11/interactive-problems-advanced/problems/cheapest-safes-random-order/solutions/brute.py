import sys


def main():
    data = sys.stdin.read().split()
    m, k = int(data[0]), int(data[1])
    order = sorted(range(1, m + 1), key=lambda i: (int(data[1 + i]), i))
    print(*order[:k])


main()
