import sys


def glow_bill(n, a):
    # a[i] is the colour code of bulb i + 1. Return the total glow modulo 1000000007.
    prefix = [0]
    for v in a:
        prefix.append(prefix[-1] ^ v)
    m = len(prefix)
    column = []
    width = max(prefix).bit_length()
    for b in range(width):
        column.append(int("".join("1" if p >> b & 1 else "0" for p in prefix), 2))  # viz: col
    ones = [bin(c).count("1") for c in column]
    total = 0
    for i in range(width):
        for j in range(i, width):
            both = bin(column[i] & column[j]).count("1")
            only_i = ones[i] - both
            only_j = ones[j] - both
            neither = m - both - only_i - only_j
            pairs = neither * both + only_i * only_j  # viz: count
            if i == j:
                total += pairs << (i + j)
            else:
                total += pairs << (i + j + 1)
    return total % 1000000007


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(glow_bill(n, [int(v) for v in data[1:]]))


main()
