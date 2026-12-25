import sys


MOD = 1000000007


def count_layouts(n):
    # Return the number of tilings of a 2 x n board, modulo MOD.
    full = [1] * (n + 1)
    half = [0] * (n + 1)
    for i in range(2, n + 1):
        half[i] = (half[i - 1] + full[i - 2]) % MOD
        full[i] = (full[i - 1] + full[i - 2] + 2 * half[i - 1]) % MOD  # viz: column
    return full[n]


def main():
    n = int(sys.stdin.read())
    print(count_layouts(n))


main()
