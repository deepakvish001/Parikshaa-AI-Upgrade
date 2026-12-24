import sys


def main():
    from math import isqrt
    data = [int(x) for x in sys.stdin.read().split()]
    for c in range(data[0]):
        a, d, b = data[1 + 3 * c:4 + 3 * c]
        if d == 0:
            print(b // a)
            continue
        p = 2 * a - d
        k = max(0, (isqrt(p * p + 8 * d * b) - p) // (2 * d) - 2)
        while (k + 1) * a + d * (k + 1) * k // 2 <= b:
            k += 1
        print(k)


main()
