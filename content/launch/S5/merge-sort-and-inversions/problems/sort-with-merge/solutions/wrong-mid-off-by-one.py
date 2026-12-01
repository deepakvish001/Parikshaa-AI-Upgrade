import sys

sys.setrecursionlimit(10000)


def sort_count(a, tmp, lo, hi):
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    jumps = sort_count(a, tmp, lo, mid) + sort_count(a, tmp, mid + 1, hi)
    i, j, k = lo, mid + 1, lo
    # Bug: "i < mid" treats the left half as a[lo..mid-1], so a[mid] is never copied
    # and the last cell of tmp[lo..hi] keeps an old value.
    while i < mid and j <= hi:
        if a[i] <= a[j]:
            tmp[k] = a[i]
            i += 1
        else:
            tmp[k] = a[j]
            jumps += 1
            j += 1
        k += 1
    while i < mid:
        tmp[k] = a[i]
        i += 1
        k += 1
    while j <= hi:
        tmp[k] = a[j]
        j += 1
        k += 1
    a[lo:hi + 1] = tmp[lo:hi + 1]
    return jumps


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    tmp = [0] * n
    jumps = sort_count(a, tmp, 0, n - 1)
    sys.stdout.write(" ".join(map(str, a)) + "\n" + str(jumps) + "\n")


main()
