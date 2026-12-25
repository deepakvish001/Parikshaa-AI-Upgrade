import sys


def min_cart_limit(w, k):
    # w holds the weights in line order, k is the most trips allowed.
    low, high = max(w), sum(w)
    while low < high:
        mid = (low + high) // 2
        trips, total, top = 1, 0, 0
        for x in w:
            total += x
            if x > top:
                top = x
            if total - top > mid:
                trips += 1
                total = top = x
        if trips <= k:
            high = mid  # viz: fits
        else:
            low = mid + 1  # viz: small
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(min_cart_limit(data[2:], k))


main()
