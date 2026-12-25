import sys


def lit_lamps(n):
    # Return a list of n + 1 counts, for 0..n.
    bits = [0] * (n + 1)
    p = 1
    for i in range(1, n + 1):
        if i == p + p and p < 64:
            p = i
        bits[i] = bits[i - p] + 1 if i - p < i else 1
    return bits


def main():
    n = int(sys.stdin.read())
    print(*lit_lamps(n))


main()
