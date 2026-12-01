import sys


def solve(n, s):
    # TODO: s is the register, a string of n letters P, A, L.
    # Return how many of the lengths 1..n have as many P as A in their first days.
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()
    sys.stdout.write(str(solve(n, s)) + "\n")


main()
