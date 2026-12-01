import sys


def first_at_least(arr, lo, hi, v):
    # first index in arr[lo..hi] with arr[idx] >= v, or hi + 1 when there is none (first true)
    ans = hi + 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if arr[mid] >= v:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    return ans


def first_above(arr, lo, hi, v):
    # first index in arr[lo..hi] with arr[idx] > v, or hi + 1 when there is none (first true)
    ans = hi + 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if arr[mid] > v:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    A = [int(x) for x in data[3:3 + n]]
    B = [int(x) for x in data[3 + n:3 + n + m]]
    out = []
    pos = 3 + n + m
    for _ in range(q):
        l1, r1, l2, r2 = int(data[pos]), int(data[pos + 1]), int(data[pos + 2]), int(data[pos + 3])
        pos += 4
        s1 = l1 - 1   # 0-based start of the A stretch; it has a packets
        s2 = l2 - 1   # 0-based start of the B stretch; it has b packets
        a = r1 - l1 + 1
        b = r2 - l2 + 1
        k = (a + b + 1) // 2   # the lower middle is the k-th smallest of the a + b packets
        # i = how many of the k smallest come from the A stretch, j = k - i from the B stretch.
        # First true: the smallest i in [max(0, k - b), min(a, k)] with B[s2 + j - 1] <= A[s1 + i].
        # i = min(a, k) is always good (A has no next packet, or B gives none), so it is the default ans.
        lo = max(0, k - b)
        hi = min(a, k) - 1
        ans = min(a, k)
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            j = k - mid
            if B[s2 + j - 1] <= A[s1 + mid]:   # viz: probe
                ans = mid
                hi = mid - 1
            else:
                lo = mid + 1
        i = ans
        j = k - i
        med = 0
        if i > 0:
            med = A[s1 + i - 1]
        if j > 0 and B[s2 + j - 1] > med:
            med = B[s2 + j - 1]
        # copies of med inside each stretch: [first >= med, first > med)
        cnt = first_above(A, s1, s1 + a - 1, med) - first_at_least(A, s1, s1 + a - 1, med)
        cnt += first_above(B, s2, s2 + b - 1, med) - first_at_least(B, s2, s2 + b - 1, med)
        out.append(f"{med} {cnt}")   # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
