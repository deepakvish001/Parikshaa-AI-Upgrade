import sys


def empty_seats(n, a, b):
    m = n - 1
    total = 0
    k = a
    b = min(b, n)
    while k <= b:
        q = m // k
        end = b if q == 0 else min(b, m // q)
        first = (q + 1) * k - n
        last = (q + 1) * end - n
        total += (first + last) * (end - k + 1) // 2  # viz: block
        k = end + 1
    return total


def main():
    n, a, b = map(int, sys.stdin.read().split())
    print(empty_seats(n, a, b))


main()
