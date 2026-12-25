import sys


def main():
    from math import isqrt
    data = [int(v) for v in sys.stdin.read().split()]
    R, q = data[0], data[1]
    for i in range(q):
        lo, hi = data[2 + 2 * i], data[3 + 2 * i]
        total = 0
        for z in range(lo, hi + 1):
            rest = R * R - z * z
            for x in range(-R, R + 1):
                left = rest - x * x
                if left >= 0:
                    y = isqrt(left)
                    if y * y == left:
                        total += 1 if y == 0 else 2
        print(total)


main()
