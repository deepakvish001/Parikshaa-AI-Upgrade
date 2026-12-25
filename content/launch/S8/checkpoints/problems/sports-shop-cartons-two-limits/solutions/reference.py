import sys


def smallest_strength(k, c, weight):
    # Return the smallest carton strength that packs everything, or -1.
    if len(weight) > k * c:
        return -1
    low, high = max(weight), sum(weight)
    while low < high:
        mid = (low + high) // 2
        used, load, items = 1, 0, 0
        for x in weight:
            if load + x > mid or items == c:
                used, load, items = used + 1, 0, 0
            load += x
            items += 1
        if used <= k:  # viz: test
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(smallest_strength(data[1], data[2], data[3:]))


main()
