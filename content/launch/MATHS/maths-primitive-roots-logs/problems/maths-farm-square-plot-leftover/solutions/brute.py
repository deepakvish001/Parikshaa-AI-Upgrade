import sys
from math import isqrt


def smallest(D):
    y = 1
    while True:
        for sign in (-1, 1):
            square = D * y * y + sign
            x = isqrt(square)
            if x > 0 and x * x == square:
                return x, y, sign
        y += 1


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        D, s, k = map(int, data[1 + 3 * i:4 + 3 * i])
        if isqrt(D) ** 2 == D:
            print(-1)
            continue
        x1, y1, sign = smallest(D)
        if sign == 1 and s == -1:
            print(-1)
            continue
        if sign == 1:
            steps = k
        else:
            steps = 2 * k if s == 1 else 2 * k - 1
        x, y = 1, 0
        for _ in range(steps):
            x, y = x * x1 + D * y * y1, x * y1 + y * x1
        print(x % 1000000007, y % 1000000007)


main()
