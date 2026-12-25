import sys


def lit_lamps(n):
    # Return a list of n + 1 counts, for 0..n.
    bits = [0] * (n + 1)
    for i in range(1, n + 1):
        bits[i] = bits[i >> 1] + (i & 1)  # viz: fill
    return bits


def main():
    n = int(sys.stdin.read())
    print(*lit_lamps(n))


main()
