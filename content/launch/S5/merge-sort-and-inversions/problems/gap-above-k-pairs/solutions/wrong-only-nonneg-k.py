import sys

sys.setrecursionlimit(10000)


def sort_count(a, tmp, lo, hi, k):
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    total = sort_count(a, tmp, lo, mid, k) + sort_count(a, tmp, mid + 1, hi, k)
    # Mistake: counts inside the merge, like inversions. When a[j] goes out first, it looks only at
    # the left items still waiting (a[i..mid]). For k >= 0 that is enough, but for k < 0 some good
    # left items (a[j] + k < a[i] <= a[j]) have already left the merge and are never counted.
    i, j, w = lo, mid + 1, lo
    p = lo
    while i <= mid and j <= hi:
        if a[i] <= a[j]:
            tmp[w] = a[i]
            i += 1
        else:
            if p < i:
                p = i
            while p <= mid and a[p] <= a[j] + k:
                p += 1
            total += mid - p + 1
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
    a[lo:hi + 1] = tmp[lo:hi + 1]
    return total


def count_drop_pairs(a, k):
    b = list(a)
    tmp = [0] * len(b)
    return sort_count(b, tmp, 0, len(b) - 1, k)


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    print(count_drop_pairs(a, k))


main()
