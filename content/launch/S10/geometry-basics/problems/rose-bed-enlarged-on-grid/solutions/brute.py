import sys
import math


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[0], d[1]
    p = [(d[2 + 2 * i], d[3 + 2 * i]) for i in range(n)]
    k = 1
    while True:
        q = [(k * a, k * b) for a, b in p]
        twice = 0
        edge = 0
        for i in range(n):
            (ax, ay), (bx, by) = q[i - 1], q[i]
            twice += ax * by - ay * bx
            edge += math.gcd(bx - ax, by - ay)
        if (abs(twice) - edge) // 2 + 1 >= m:
            print(k)
            return
        k += 1


main()
