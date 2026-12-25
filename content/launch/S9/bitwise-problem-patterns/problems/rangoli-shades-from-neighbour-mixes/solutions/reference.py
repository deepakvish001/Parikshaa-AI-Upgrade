import sys


def restore_row(n, d):
    # d[i] is the XOR of shades i and i+1 (0-indexed). Return the list of n shades.
    prefix = [0] * n
    for i in range(1, n):
        prefix[i] = prefix[i - 1] ^ d[i - 1]  # viz: walk
    first = 0
    for bit in range(30):
        ones = sum((p >> bit) & 1 for p in prefix)
        if 2 * ones > n:
            first |= 1 << bit  # viz: bit
    return [p ^ first for p in prefix]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    d = [int(x) for x in data[1:]]
    print(*restore_row(n, d))


main()
