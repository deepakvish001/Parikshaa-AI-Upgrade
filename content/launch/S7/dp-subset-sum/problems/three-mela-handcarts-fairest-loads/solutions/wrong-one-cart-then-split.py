import sys


def smallest_spread(n, w):
    # Return the smallest (heaviest - lightest) over all loadings of three carts.
    total = sum(w)
    reach = {0: []}
    for i, x in enumerate(w):
        for s, used in list(reach.items()):
            reach.setdefault(s + x, used + [i])
    first = min(reach, key=lambda s: (abs(3 * s - total), s))
    bits = 1
    for i, x in enumerate(w):
        if i not in reach[first]:
            bits |= bits << x
    return min(max(first, b, total - first - b) - min(first, b, total - first - b)
               for b in range(total - first + 1) if bits >> b & 1)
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
