import sys


M = 998244353


def inverse(x):
    return pow(x, M - 2, M)


def first_to_finish(a, b, c):
    # Return (kaju, barfi, peda): the chance of finishing first, modulo M.
    w = inverse((b * c + a * c + a * b) % M)
    return b * c % M * w % M, a * c % M * w % M, a * b % M * w % M
    s = inverse(a + b + c)
    ab = inverse(a + b)
    ac = inverse(a + c)
    bc = inverse(b + c)
    kaju = b * c % M * s % M * (ab + ac) % M  # viz: kaju
    barfi = a * c % M * s % M * (ab + bc) % M  # viz: barfi
    peda = a * b % M * s % M * (ac + bc) % M
    return kaju, barfi, peda


def main():
    data = list(map(int, sys.stdin.read().split()))
    for t in range(data[0]):
        print(*first_to_finish(*data[1 + 3 * t:4 + 3 * t]))


main()
