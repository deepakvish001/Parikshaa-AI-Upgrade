import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = data[2:2 + n]
    for k in range(q):
        l, r = data[2 + n + 2 * k], data[3 + n + 2 * k]
        shades = set()
        for i in range(l - 1, r):
            mix = 0
            for j in range(i, r):
                mix |= a[j]
                shades.add(mix)
        print(len(shades))


main()
