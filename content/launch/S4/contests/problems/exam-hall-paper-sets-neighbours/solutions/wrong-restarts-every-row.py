import sys


def same_pairs(r, c, k):
    # Return the number of neighbouring pairs with the same set.
    pairs = 0
    if k == 1:
        pairs += r * (c - 1)
    if c >= k or k == 1:
        pairs += c * (r - 1)
    return pairs  # viz: hall


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    for i in range(t):
        r, c, k = (int(x) for x in data[1 + 3 * i:4 + 3 * i])
        print(same_pairs(r, c, k))


main()
