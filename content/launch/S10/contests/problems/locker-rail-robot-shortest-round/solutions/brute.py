import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s = data[0], data[1]
    M = 998244353
    inv = pow(100, M - 2, M)
    items = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    total = 0
    for mask in range(1 << n):
        chance = 1
        left = right = 0
        for i, (x, p) in enumerate(items):
            if mask >> i & 1:
                chance = chance * p * inv % M
                left = max(left, s - x)
                right = max(right, x - s)
            else:
                chance = chance * (100 - p) * inv % M
        walk = min(2 * left + right, 2 * right + left)
        total = (total + chance * walk) % M
    print(total)


main()
