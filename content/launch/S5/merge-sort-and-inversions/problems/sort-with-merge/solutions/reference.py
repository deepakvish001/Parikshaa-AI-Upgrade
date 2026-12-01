import sys

sys.setrecursionlimit(10000)


def sort_count(a, tmp, lo, hi):
    # Sorts a[lo..hi] (both ends included) and returns the number of jumps inside it.
    # Base case: one number is already sorted, and it has no jumps.
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    # Leap of faith: both halves come back sorted, with their own jumps counted.
    jumps = sort_count(a, tmp, lo, mid) + sort_count(a, tmp, mid + 1, hi)
    # Merge a[lo..mid] and a[mid+1..hi] into tmp[lo..hi].
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[i] <= a[j]:
            # A tie goes to the left half: that is not a jump.
            tmp[k] = a[i]
            i += 1
        else:
            # A right number goes first while left numbers still wait: one jump.
            tmp[k] = a[j]
            jumps += 1  # viz: jump
            j += 1
        k += 1
    # Copy the leftover of whichever half is not empty (no comparisons, so no jumps).
    while i <= mid:
        tmp[k] = a[i]
        i += 1
        k += 1
    while j <= hi:
        tmp[k] = a[j]
        j += 1
        k += 1
    a[lo:hi + 1] = tmp[lo:hi + 1]  # viz: merged
    return jumps


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    tmp = [0] * n  # one buffer, made once and shared by every merge
    jumps = sort_count(a, tmp, 0, n - 1)
    sys.stdout.write(" ".join(map(str, a)) + "\n" + str(jumps) + "\n")


main()
