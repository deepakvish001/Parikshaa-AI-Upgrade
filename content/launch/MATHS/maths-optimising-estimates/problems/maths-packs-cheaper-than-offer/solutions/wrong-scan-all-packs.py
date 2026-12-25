import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    packs = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    base = 2 + 2 * n
    for k in range(q):
        x, y = data[base + 2 * k], data[base + 2 * k + 1]
        lower, equal = 0, 0
        for price, gram in packs:
            left, right = price * y, x * gram
            if left < right:
                lower += 1
            elif left == right:
                equal += 1
        print(lower, equal)


main()
