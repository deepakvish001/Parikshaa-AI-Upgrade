import sys


def h_index(n, baskets):
    # baskets is sorted from small to large. Return the honour number h.
    low, high = 0, n
    while low < high:
        mid = (low + high) // 2  # viz: probe
        if baskets[mid] >= n - mid:
            high = mid
        else:
            low = mid + 1
    return baskets[low] if low < n else 0


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    baskets = [int(x) for x in data[1:n + 1]]
    print(h_index(n, baskets))


main()
