import sys


def boxes(x, k):
    d = 0
    while (x >> d) > k:
        d += 1
    extra = x & ((1 << d) - 1) if (x >> d) == k else 0
    return (1 << d) + extra


def find_box(n, k, p):
    # Return (box number, laddoos in it) for laddoo p.
    before = 0
    while n > k:
        left = n - n // 2  # viz: cut
        if p <= left:
            n = left
        else:
            before += boxes(left, k)  # viz: right
            p -= left
            n -= left
    return before + 1, n


def main():
    data = list(map(int, sys.stdin.read().split()))
    for q in range(data[0]):
        n, k, p = data[1 + 3 * q : 4 + 3 * q]
        print(*find_box(n, k, p))


main()
