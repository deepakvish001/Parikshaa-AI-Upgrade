import sys


def main():
    data = sys.stdin.read().split()
    a, L = int(data[0]), int(data[1])
    k = 1
    p = a                                # viz: read
    # p is always a^k. Climb while the NEXT power p * a is still not above L,
    # checked as p <= L // a so that p * a is never computed when it would be too big.
    while p <= L // a:
        p = p * a
        k = k + 1                        # viz: round
    if p <= L:
        k = k + 1                        # viz: last
    print(k)                             # viz: print


main()
