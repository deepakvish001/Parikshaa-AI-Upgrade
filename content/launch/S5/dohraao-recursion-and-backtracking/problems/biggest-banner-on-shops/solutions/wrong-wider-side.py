import sys

sys.setrecursionlimit(10000)


# Wrong: the crossing banner grows towards the WIDER next shop, thinking more width means
# more area. But a wide, low shop can cut the height of the banner, and the best banner is missed.
def cross_best(h, w, lo, mid, hi):
    i, j = mid, mid + 1
    low = min(h[i], h[j])
    width = w[i] + w[j]
    best = low * width
    while i > lo or j < hi:
        if j < hi and (i == lo or w[j + 1] >= w[i - 1]):
            j += 1
            low = min(low, h[j])
            width += w[j]
        else:
            i -= 1
            low = min(low, h[i])
            width += w[i]
        best = max(best, low * width)
    return best


def best_area(h, w, lo, hi):
    if lo == hi:
        return h[lo] * w[lo]
    mid = (lo + hi) // 2
    return max(best_area(h, w, lo, mid), best_area(h, w, mid + 1, hi), cross_best(h, w, lo, mid, hi))


data = sys.stdin.buffer.read().split()
n = int(data[0])
w = [int(v) for v in data[1:1 + n]]
h = [int(v) for v in data[1 + n:1 + 2 * n]]
print(best_area(h, w, 0, n - 1))
