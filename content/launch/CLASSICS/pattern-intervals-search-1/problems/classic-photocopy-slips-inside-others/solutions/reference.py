import sys


def kept_slips(left, right):
    # left[i], right[i] are the pages of one slip. Return a list of (left, right) pairs that stay.
    slips = sorted(zip(left, right), key=lambda s: (s[0], -s[1]))
    kept = []
    far = 0
    for at in range(len(slips)):
        first, last = slips[at]
        if last > far:  # viz: look
            kept.append(slips[at])
            far = last
    return kept


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    left = [int(x) for x in data[1 : 2 * n + 1 : 2]]
    right = [int(x) for x in data[2 : 2 * n + 2 : 2]]
    kept = kept_slips(left, right)
    print(len(kept))
    for a, b in kept:
        print(a, b)


main()
