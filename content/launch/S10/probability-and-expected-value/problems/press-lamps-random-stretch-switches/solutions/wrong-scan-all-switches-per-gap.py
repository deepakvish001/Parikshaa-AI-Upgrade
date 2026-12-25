import sys


def glowing_stretches(n, k, left, right):
    # Return the expected number of glowing stretches modulo 998244353.
    mod = 998244353
    ends = [0] * (n + 1)
    for gap in range(n + 1):
        for l, r in zip(left, right):
            if l == gap + 1 or r == gap:
                ends[gap] += 1
    share = pow(len(left), mod - 2, mod)
    total = 0
    for gap in range(n + 1):
        same = pow((1 - 2 * ends[gap] * share) % mod, k, mod)
        total = (total + 1 - same) % mod  # viz: gap
    return total * pow(4, mod - 2, mod) % mod


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[0], data[1], data[2]
    left = data[3:3 + 2 * m:2]
    right = data[4:4 + 2 * m:2]
    print(glowing_stretches(n, k, left, right))


main()
