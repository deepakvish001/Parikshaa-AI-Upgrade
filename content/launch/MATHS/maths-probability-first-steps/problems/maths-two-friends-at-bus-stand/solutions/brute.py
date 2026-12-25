import sys
import math


def main():
    data = list(map(int, sys.stdin.read().split()))
    for k in range(data[0]):
        P, Q, a, b = data[1 + 4 * k:5 + 4 * k]
        twice = 0
        prev = max(0, min(Q, a) - max(0, -b))
        for x in range(1, P + 1):
            cur = max(0, min(Q, x + a) - max(0, x - b))
            twice += prev + cur
            prev = cur
        g = math.gcd(twice, 2 * P * Q)
        print(twice // g, 2 * P * Q // g)


main()
