import sys

sys.setrecursionlimit(10000)


def count_pairs(a, tmp, lo, hi):
    # Sorts a[lo..hi] (both ends included) and returns the pairs i < j inside it with a[i] > 2 * a[j].
    # Base case: one number has no pair.
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    # Leap of faith: pairs inside each half are counted, and each half comes back sorted.
    cnt = count_pairs(a, tmp, lo, mid) + count_pairs(a, tmp, mid + 1, hi)
    # Pass 1, before the merge: pairs across the halves. 2 * a[j] grows with j, so the first left
    # number above it only moves right. This works for negative numbers too.
    i = lo
    for j in range(mid + 1, hi + 1):
        while i <= mid and a[i] <= 2 * a[j]:
            i += 1
        cnt += mid - i + 1  # viz: count
    # Pass 2: the ordinary merge, only to sort a[lo..hi] for the caller.
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[i] <= a[j]:
            tmp[k] = a[i]
            i += 1
        else:
            tmp[k] = a[j]
            j += 1
        k += 1
    while i <= mid:
        tmp[k] = a[i]
        i += 1
        k += 1
    while j <= hi:
        tmp[k] = a[j]
        j += 1
        k += 1
    a[lo:hi + 1] = tmp[lo:hi + 1]  # viz: merged
    return cnt


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    tmp = [0] * n
    sys.stdout.write(str(count_pairs(a, tmp, 0, n - 1)) + "\n")


main()
