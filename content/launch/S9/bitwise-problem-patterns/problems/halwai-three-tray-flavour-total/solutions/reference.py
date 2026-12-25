import sys


def flavour_total(n, a, b, c):
    # a, b, c are the flavour numbers of the three trays. Return the total modulo 1000000007.
    total = 0
    for bit in range(30):
        no_a = sum(1 for x in a if not (x >> bit) & 1)
        no_b = sum(1 for y in b if not (y >> bit) & 1)
        has_c = sum((z >> bit) & 1 for z in c)
        pairs = n * n - no_a * no_b
        if has_c:
            total = (total + pairs * has_c * (1 << bit)) % 1000000007  # viz: bit
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    values = [int(x) for x in data[1:]]
    print(flavour_total(n, values[:n], values[n:2 * n], values[2 * n:]))


main()
