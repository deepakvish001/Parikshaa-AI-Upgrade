import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, g = data[:3]
    a = data[3:3 + n]
    for i in range(q):
        l, r = data[3 + n + 2 * i], data[4 + n + 2 * i]
        values = sorted(set(a[l - 1:r]))
        print(1 + sum(1 for x, y in zip(values, values[1:]) if y - x > g))


main()
