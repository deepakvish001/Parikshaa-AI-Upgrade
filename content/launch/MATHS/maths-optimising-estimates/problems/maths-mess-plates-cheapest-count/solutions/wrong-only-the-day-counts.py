import sys


def best_plates(n, r, d, s, w):
    # day i: d[i] students, s[i] a missing plate, w[i] a spare plate. Return (x, cost).
    points = sorted(set(d) | {0})
    low, high = 0, len(points) - 1
    while low < high:
        mid = (low + high) // 2
        a, b = points[mid], points[mid + 1]
        change = r * (b * b - a * a)
        for need, short, spare in zip(d, s, w):
            change += spare * (b - a) if need <= a else -short * (b - a)
        if change >= 0:  # viz: probe
            high = mid
        else:
            low = mid + 1
    low = points[low]
    cost = r * low * low
    for need, short, spare in zip(d, s, w):
        cost += short * (need - low) if need > low else spare * (low - need)
    return low, cost


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, r = data[0], data[1]
    print(*best_plates(n, r, data[2::3], data[3::3], data[4::3]))


main()
