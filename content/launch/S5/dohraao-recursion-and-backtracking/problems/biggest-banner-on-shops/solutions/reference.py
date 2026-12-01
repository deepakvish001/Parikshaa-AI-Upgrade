import sys

sys.setrecursionlimit(10000)


def cross_best(h, w, lo, mid, hi):
    # Best banner that covers both shop mid and shop mid + 1, inside lo..hi.
    i, j = mid, mid + 1
    low = min(h[i], h[j])
    width = w[i] + w[j]
    best = low * width
    while i > lo or j < hi:
        # Grow towards the taller next shop: the height drops as little as possible.
        if j < hi and (i == lo or h[j + 1] >= h[i - 1]):
            j += 1
            low = min(low, h[j])
            width += w[j]
        else:
            i -= 1
            low = min(low, h[i])
            width += w[i]
        if low * width > best:
            best = low * width
    return best


def best_area(h, w, lo, hi):
    if lo == hi:
        res = h[lo] * w[lo]  # viz: base
        return res
    mid = (lo + hi) // 2
    left_best = best_area(h, w, lo, mid)
    right_best = best_area(h, w, mid + 1, hi)
    cross = cross_best(h, w, lo, mid, hi)
    res = max(left_best, right_best, cross)  # viz: combine
    return res


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    w = [int(v) for v in data[1:1 + n]]
    h = [int(v) for v in data[1 + n:1 + 2 * n]]
    print(best_area(h, w, 0, n - 1))


main()
