import sys


def sweetness(v, b, x0, c1, c2, n):
    # Return the sugar percent after n days.
    p = b / v
    q = (v - b) / v
    steady = (q * c1 + c2) / (1 + q)
    x = steady + (x0 - steady) * q ** (2 * min(n // 2, 500000))  # viz: pairs
    if n % 2 == 1:
        x = q * x + p * c1  # viz: odd
    return x


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        v, b, x0, c1, c2, n = map(int, data[1 + 6 * i:7 + 6 * i])
        print("%.6f" % sweetness(v, b, x0, c1, c2, n))


main()
