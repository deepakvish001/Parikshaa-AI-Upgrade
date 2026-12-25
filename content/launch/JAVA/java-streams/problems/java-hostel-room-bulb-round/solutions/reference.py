import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    for i in range(d[0]):
        a, b, k = d[1 + 3 * i:4 + 3 * i]
        first = (a + k - 1) // k * k
        if first > b:
            print(0, 0, -1)
            continue
        c = (b - first) // k + 1
        print(c, c * (first + first + (c - 1) * k) // 2, first)


main()
