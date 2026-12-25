import random

TOP = 1000000
P1, P2 = 1000000007, 998244353


def powers(base, mod):
    out = [1] * (TOP + 1)
    for i in range(1, TOP + 1):
        out[i] = out[i - 1] * base % mod
    return out


def count_shifted(pattern, row):
    # Count the parts of row that equal the pattern, in any order, after one common shift.
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
