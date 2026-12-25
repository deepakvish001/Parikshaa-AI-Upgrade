import sys


MOD = 998244353


def count_layouts(n):
    # Return the number of tilings of a 2 x n board, modulo MOD.
    full = [1] * (n + 1)
    half = [0] * (n + 1)
    for i in range(2, n + 1):
        older = 0
        for j in range(i - 2):
            older += full[j]
        full[i] = (full[i - 1] + full[i - 2] + 2 * older) % MOD
    return full[n]


def main():
    n = int(sys.stdin.read())
    print(count_layouts(n))


main()
