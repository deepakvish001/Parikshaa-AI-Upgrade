import sys


def smallest_spread(n, w):
    # Keeps only the loadings whose heaviest cart is as light as possible.
    total = sum(w)
    reach = [1] + [0] * total
    for x in w:
        new = [reach[a] | (reach[a] << x) for a in range(total + 1)]
        for a in range(x, total + 1):
            new[a] |= reach[a - x]
        reach = new
    best = (total, total)
    for a in range(total + 1):
        bits = reach[a]
        while bits:
            b = (bits & -bits).bit_length() - 1
            bits &= bits - 1
            c = total - a - b
            best = min(best, (max(a, b, c), max(a, b, c) - min(a, b, c)))
    return best[1]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(smallest_spread(data[0], data[1:]))


main()
