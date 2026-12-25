import sys


def sum_squares(x):
    mod = 1000000007
    n = len(x)
    used = 0
    always = [(1 << 30) - 1] * 30
    ever_without = [0] * 30
    for v in x:
        used |= v
        for b in range(30):
            if v >> b & 1:
                always[b] &= v
            else:
                ever_without[b] |= v
    bulbs = [b for b in range(30) if used >> b & 1]
    total = 0
    for b in bulbs:
        for c in bulbs:
            twins = bool(always[b] >> c & 1) and not ever_without[b] >> c & 1
            sets = pow(2, n - 1, mod) if twins else pow(2, n - 2, mod)
            total = (total + (1 << (b + c)) * sets) % mod  # viz: pair
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(sum_squares(data[1:]))


main()
