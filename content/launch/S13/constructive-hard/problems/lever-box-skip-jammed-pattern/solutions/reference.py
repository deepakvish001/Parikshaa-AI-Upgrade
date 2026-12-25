import sys


def lever_walk(n, a, b, f):
    # Return the list of patterns, or an empty list if there is no such test.
    order = []

    def full(a, b, free):
        # every pattern over the levers in free, from a to b (different parity)
        diff = a ^ b
        d = diff & -diff
        rest = free ^ d
        if rest == 0:
            order.extend([a, b])  # viz: pair
            return
        c = a ^ (rest & -rest)
        full(a, c, rest)
        full(c ^ d, b, rest)

    def skip(a, b, free):
        # the same without f; a and b have the other parity than f
        diff = a ^ b
        d = diff & -diff
        rest = free ^ d
        low = rest & -rest
        if rest == low:
            order.extend([a, a ^ b ^ f, b])  # viz: three
            return
        if (a ^ f) & d == 0:
            c = a ^ low ^ ((rest ^ low) & -(rest ^ low))
            skip(a, c, rest)
            full(c ^ d, b, rest)
        else:
            c = a ^ low
            if c == b ^ d:
                c = a ^ ((rest ^ low) & -(rest ^ low))
            full(a, c, rest)
            skip(c ^ d, b, rest)

    odd = bin(f).count("1") % 2
    if bin(a).count("1") % 2 == odd or bin(b).count("1") % 2 == odd:
        return []
    skip(a, b, 2**n - 1)
    return order


def main():
    n, a, b, f = map(int, sys.stdin.read().split())
    order = lever_walk(n, a, b, f)
    print(*order if order else [-1])


main()
