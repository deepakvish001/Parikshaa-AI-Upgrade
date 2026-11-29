import sys


def solve(n, s, A, C):
    # TODO: make the n values and return the sum of a_i * a_(n+1-i) mod 10^9 + 7.
    # A plain list of 5 * 10^6 ints does not fit in 64 MB; look at the array module.
    return []


def main():
    n, s, A, C = map(int, sys.stdin.buffer.read().split())
    sys.stdout.write("\n".join(map(str, solve(n, s, A, C))) + "\n")


main()
