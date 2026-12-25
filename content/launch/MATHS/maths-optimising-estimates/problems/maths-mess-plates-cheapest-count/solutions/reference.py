import sys


def best_plates(n, r, d, s, w):
    # day i: d[i] students, s[i] a missing plate, w[i] a spare plate. Return (x, cost).
    low, high = 0, max(d)
    while low < high:
        mid = (low + high) // 2
        change = r * (2 * mid + 1)
        for need, short, spare in zip(d, s, w):
            change += spare if need <= mid else -short
        if change >= 0:  # viz: probe
            high = mid
        else:
            low = mid + 1
    cost = r * low * low
    for need, short, spare in zip(d, s, w):
        cost += short * (need - low) if need > low else spare * (low - need)
    return low, cost


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, r = data[0], data[1]
    print(*best_plates(n, r, data[2::3], data[3::3], data[4::3]))


main()
