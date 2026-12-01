import sys

sys.setrecursionlimit(10000)


def count_inversions(a, tmp, lo, hi):
    # Sorts a[lo..hi] (both ends included) and returns the pairs i < j inside it with a[i] > a[j].
    # Base case: one coach has no pair.
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    # Leap of faith: the pairs inside each half are counted, and each half comes back sorted.
    inv = count_inversions(a, tmp, lo, mid) + count_inversions(a, tmp, mid + 1, hi)
    # Pairs across the halves are counted while we merge. Python ints never overflow.
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[i] <= a[j]:
            # Equal numbers are not out of order, so a tie goes left and counts nothing.
            tmp[k] = a[i]
            i += 1
        else:
            # a[j] is smaller than a[i] and than every left number after it: mid - i + 1 pairs.
            tmp[k] = a[j]
            inv += mid - i + 1  # viz: cross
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
    return inv


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    tmp = [0] * n  # one buffer, made once and shared by every merge
    sys.stdout.write(str(count_inversions(a, tmp, 0, n - 1)) + "\n")


main()
