import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        a, b, m, lo, hi = data[1 + 5 * i: 6 + 5 * i]
        count, first = 0, -1
        for x in range(lo, hi + 1):
            if (a * x - b) % m == 0:
                count += 1
                if first < 0:
                    first = x
        print(count, first)


main()
