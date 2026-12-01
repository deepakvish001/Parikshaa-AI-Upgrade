import sys

sys.setrecursionlimit(10000)


def count_smaller(a, tmp, cnt, lo, hi):
    if lo >= hi:
        return
    mid = (lo + hi) // 2
    count_smaller(a, tmp, cnt, lo, mid)
    count_smaller(a, tmp, cnt, mid + 1, hi)
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[i] <= a[j]:
            # Bug: sorts the scores themselves and adds to cnt[i], the score's current place. After earlier
            # merges the score at place i is no longer the score of student i, so the count lands on the
            # wrong student.
            cnt[i] += j - (mid + 1)
            tmp[k] = a[i]
            i += 1
        else:
            tmp[k] = a[j]
            j += 1
        k += 1
    while i <= mid:
        cnt[i] += j - (mid + 1)
        tmp[k] = a[i]
        i += 1
        k += 1
    while j <= hi:
        tmp[k] = a[j]
        j += 1
        k += 1
    a[lo:hi + 1] = tmp[lo:hi + 1]


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    tmp = [0] * n
    cnt = [0] * n
    count_smaller(a, tmp, cnt, 0, n - 1)
    sys.stdout.write(" ".join(map(str, cnt)) + "\n")


main()
