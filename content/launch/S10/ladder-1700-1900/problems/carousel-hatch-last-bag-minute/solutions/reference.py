import sys


def last_minute(n, L, k, p):
    held = {}
    for stop in p:
        held[stop] = held.get(stop, 0) + 1
    low, high = n - 1, max(p) + n * L
    while low < high:
        mid = (low + high) // 2
        extra = 0
        for stop, many in held.items():
            room = (mid - stop) // L + 1 if mid >= stop else 0
            if many > room:
                extra += many - room
        if extra <= k:
            high = mid  # viz: fits
        else:
            low = mid + 1  # viz: tight
    return low


def main():
    data = sys.stdin.read().split()
    n, L, k = int(data[0]), int(data[1]), int(data[2])
    p = [int(x) for x in data[3:]]
    print(last_minute(n, L, k, p))


main()
