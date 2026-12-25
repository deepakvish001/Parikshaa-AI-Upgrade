import sys


def count_pairs(a, b):
    # Return the number of pairs whose fractions add up to at most 1.
    coach = sorted(zip(a, b), key=lambda c: (c[0] << 130) // c[1])  # viz: order
    low, high, total = 0, len(coach) - 1, 0
    while low < high:
        p, q = coach[low]
        r, s = coach[high]
        if p * 10**18 // q + r * 10**18 // s <= 10**18:
            total += high - low  # viz: fits
            low += 1
        else:
            high -= 1  # viz: full
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:2 * n + 1:2]]
    b = [int(x) for x in data[2:2 * n + 2:2]]
    print(count_pairs(a, b))


main()
