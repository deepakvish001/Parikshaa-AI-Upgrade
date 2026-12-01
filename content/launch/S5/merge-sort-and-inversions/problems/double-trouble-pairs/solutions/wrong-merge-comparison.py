import sys

sys.setrecursionlimit(10000)


def count_pairs(a, tmp, lo, hi):
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    cnt = count_pairs(a, tmp, lo, mid) + count_pairs(a, tmp, mid + 1, hi)
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[i] <= a[j]:
            tmp[k] = a[i]
            i += 1
        else:
            # Bug: counts inside the merge. The merge moved i by a[i] <= a[j], not by a[i] <= 2 * a[j],
            # so the left numbers from i on are not the ones above 2 * a[j].
            if a[i] > 2 * a[j]:
                cnt += mid - i + 1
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
    a[lo:hi + 1] = tmp[lo:hi + 1]
    return cnt


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    tmp = [0] * n
    sys.stdout.write(str(count_pairs(a, tmp, 0, n - 1)) + "\n")


main()
