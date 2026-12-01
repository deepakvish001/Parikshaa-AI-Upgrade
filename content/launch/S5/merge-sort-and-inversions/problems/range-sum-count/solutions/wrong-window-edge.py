import sys

sys.setrecursionlimit(10000)


def sort_count(p, tmp, lo, hi, L, R):
    # Sort p[lo..hi] and return the pairs i < j inside it with L <= p[j] - p[i] <= R.
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    total = sort_count(p, tmp, lo, mid, L, R) + sort_count(p, tmp, mid + 1, hi, L, R)
    # Cross pairs: i in the left half, j in the right half. Both halves are sorted now.
    # For p[j], the good p[i] are the left items in [p[j] - R, p[j] - L]: a window that only moves right.
    first = lo  # first left index with p[i] >= p[j] - R
    past = lo   # first left index with p[i] > p[j] - L
    for j in range(mid + 1, hi + 1):
        while first <= mid and p[first] < p[j] - R:
            first += 1
        # Mistake: < instead of <=, so a stretch whose total is exactly L is left out.
        while past <= mid and p[past] < p[j] - L:
            past += 1
        total += past - first
    # The usual merge of the two sorted halves, through the shared buffer.
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if p[i] <= p[j]:
            tmp[k] = p[i]
            i += 1
        else:
            tmp[k] = p[j]
            j += 1
        k += 1
    while i <= mid:
        tmp[k] = p[i]
        i += 1
        k += 1
    while j <= hi:
        tmp[k] = p[j]
        j += 1
        k += 1
    p[lo:hi + 1] = tmp[lo:hi + 1]
    return total


def count_range_sums(a, L, R):
    # p[0] = 0 and p[r] = a[0] + ... + a[r - 1]. The days l..r have the total p[r] - p[l - 1].
    n = len(a)
    p = [0] * (n + 1)
    for r in range(n):
        p[r + 1] = p[r] + a[r]
    tmp = [0] * (n + 1)
    return sort_count(p, tmp, 0, n, L, R)


def main():
    data = sys.stdin.buffer.read().split()
    n, L, R = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    print(count_range_sums(a, L, R))


main()
