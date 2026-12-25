import sys


def total_power(n, x):
    # x[0..n-1] are the positions. Return the total power modulo 1000000007.
    mod = 1000000007
    w0 = w1 = w2 = 0
    t0 = t1 = t2 = 0
    total = 0
    for v in sorted(set(x)):
        square = v * v % mod
        total = (total + square * t0 - 2 * v * t1 + t2) % mod  # viz: add
        t0 = (2 * t0 + w0 + 2) % mod
        t1 = (2 * t1 + w1 + 2 * v) % mod
        t2 = (2 * t2 + w2 + 2 * square) % mod
        w0 = (2 * w0 + 1) % mod
        w1 = (2 * w1 + v) % mod
        w2 = (2 * w2 + square) % mod
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1:1 + n]]
    print(total_power(n, x))


main()
