import sys


def upto(n, p):
    total = 0
    q = p
    while q <= n:
        full, rest = n // q, n % q
        total += q * (full * (full - 1) // 2) + full * (rest + 1)  # viz: block
        q *= p
    return total


def split_count(a, b, p):
    return upto(b, p) - upto(a - 1, p)


def main():
    data = sys.stdin.read().split()
    for t in range(int(data[0])):
        a, b, p = (int(x) for x in data[3 * t + 1:3 * t + 4])
        print(split_count(a, b, p))


main()
