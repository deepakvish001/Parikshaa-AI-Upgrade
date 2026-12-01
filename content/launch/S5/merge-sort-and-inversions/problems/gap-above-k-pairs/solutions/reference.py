import sys

sys.setrecursionlimit(10000)


def sort_count(a, tmp, lo, hi, k):
    # Sort a[lo..hi] and return the pairs i < j inside it with a[i] - a[j] > k.
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    total = sort_count(a, tmp, lo, mid, k) + sort_count(a, tmp, mid + 1, hi, k)
    # Cross pairs: i in the left half, j in the right half. Both halves are sorted now.
    # a[i] - a[j] > k means a[i] > a[j] + k: for a[j], the good left items are a[p..mid].
    p = lo  # first left index with a[p] > a[j] + k
    for j in range(mid + 1, hi + 1):
        while p <= mid and a[p] <= a[j] + k:
            p += 1
        total += mid - p + 1  # viz: count
    # The usual merge of the two sorted halves, through the shared buffer.
    i, j, w = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[i] <= a[j]:
            tmp[w] = a[i]
            i += 1
        else:
            tmp[w] = a[j]
            j += 1
        w += 1
    while i <= mid:
        tmp[w] = a[i]
        i += 1
        w += 1
    while j <= hi:
        tmp[w] = a[j]
        j += 1
        w += 1
    a[lo:hi + 1] = tmp[lo:hi + 1]  # viz: merged
    return total


def count_drop_pairs(a, k):
    # Works on a copy, so the caller's list stays as it was.
    b = list(a)
    tmp = [0] * len(b)
    return sort_count(b, tmp, 0, len(b) - 1, k)


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    print(count_drop_pairs(a, k))


main()
