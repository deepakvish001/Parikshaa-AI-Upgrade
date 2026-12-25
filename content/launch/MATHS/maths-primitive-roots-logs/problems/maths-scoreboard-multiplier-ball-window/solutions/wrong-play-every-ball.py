import sys


def first_exponent(a, b, m):
    # smallest k >= 1 with a^k = b (mod m), or -1
    n = math.isqrt(m) + 1
    table = {}
    x = b
    for j in range(n):
        table[x] = j
        x = x * a % m
    step = pow(a, n, m)
    x = 1
    for i in range(1, n + 1):
        x = x * step % m
        if x in table:
            return i * n - table[x]
    return -1


def ball_window(a, b, m, low, high):
    # Return [count of balls in low..high showing b, first such ball or -1].
    k = 0 if b == 1 else first_exponent(a, b, m)
    total, first = 0, -1
    if k >= 0:
        period, x = 1, a
        while x != 1:
            x = x * a % m
            period += 1
        if k < low:
            k += (low - k + period - 1) // period * period
        if k <= high:
            total, first = (high - k) // period + 1, k
    res = [total, first]  # viz: done
    return res


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(*ball_window(*[int(v) for v in data[5 * i + 1:5 * i + 6]]))


import math
main()
