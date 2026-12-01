import sys

sys.setrecursionlimit(10000)


def count_smaller(a, idx, tmp, cnt, lo, hi):
    # Sorts idx[lo..hi] by score (a[idx[k]]), and adds to cnt[s] the smaller scores to the right of
    # student s that are inside this part. The values never move; only the indexes do.
    # Base case: one student has nobody to the right inside this part.
    if lo >= hi:
        return
    mid = (lo + hi) // 2
    # Leap of faith: both halves get their own counts and come back sorted by score.
    count_smaller(a, idx, tmp, cnt, lo, mid)
    count_smaller(a, idx, tmp, cnt, mid + 1, hi)
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[idx[i]] <= a[idx[j]]:
            # Left student goes out. The right students already out (j - (mid + 1) of them) all have a
            # strictly smaller score (a tie would have gone left), and all of them stand to the right.
            cnt[idx[i]] += j - (mid + 1)  # viz: place
            tmp[k] = idx[i]
            i += 1
        else:
            tmp[k] = idx[j]
            j += 1
        k += 1
    while i <= mid:
        # Right half is used up: every right student is smaller, j - (mid + 1) = hi - mid of them.
        cnt[idx[i]] += j - (mid + 1)  # viz: place
        tmp[k] = idx[i]
        i += 1
        k += 1
    while j <= hi:
        tmp[k] = idx[j]
        j += 1
        k += 1
    idx[lo:hi + 1] = tmp[lo:hi + 1]


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    idx = list(range(n))  # idx[k] = which student stands at place k of the part being sorted
    tmp = [0] * n
    cnt = [0] * n  # cnt[s] belongs to student s, whatever place s has moved to
    count_smaller(a, idx, tmp, cnt, 0, n - 1)
    sys.stdout.write(" ".join(map(str, cnt)) + "\n")


main()
