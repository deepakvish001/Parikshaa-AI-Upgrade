import sys


def smallest_cap(n, d, L, size):
    # size is in recording order; at most L videos a night, d nights. Return the cap or -1.
    if n > d * L:
        return -1
    low, high = max(size), sum(size)
    while low < high:
        cap = (low + high) // 2
        nights, used, files = 1, 0, 0
        for s in size:
            if used + s > cap or files == L:
                nights, used, files = nights + 1, 0, 0
            used += s
            files += 1
        if nights <= d:
            high = cap  # viz: fits
        else:
            low = cap + 1  # viz: short
    return low


def main():
    data = sys.stdin.read().split()
    n, d, L = int(data[0]), int(data[1]), int(data[2])
    print(smallest_cap(n, d, L, [int(x) for x in data[3:]]))


main()
