import sys


def smallest_spread(n, w):
    # Return the smallest (heaviest - lightest) over all loadings of three carts.
    carts = [0, 0, 0]
    for x in sorted(w, reverse=True):
        carts[carts.index(min(carts))] += x
    return max(carts) - min(carts)
    total = sum(w)
    rows = [0] * (total + 1)
    rows[0] = 1
    for x in w:
        new = [rows[a] | (rows[a] << x) for a in range(total + 1)]
        for a in range(x, total + 1):
            new[a] |= rows[a - x]
        rows = new  # viz: sack
    best = total
    for a in range(total + 1):
        bits = rows[a]
        while bits:
            b = (bits & -bits).bit_length() - 1
            bits &= bits - 1
            c = total - a - b
            best = min(best, max(a, b, c) - min(a, b, c))
    return best


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(smallest_spread(data[0], data[1:]))


main()
