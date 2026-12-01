import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]   # a[0..n-1], non-increasing
    out = []
    for j in range(q):
        k = int(data[2 + n + j])
        cut = a[k - 1]   # viz: cutoff
        # first true of "a[i] <= cut": the first rank that has the cutoff score
        lo, hi = 0, n - 1
        first = k - 1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if a[mid] <= cut:
                first = mid
                hi = mid - 1
            else:
                lo = mid + 1
        # last true of "a[i] >= cut": the last rank that has the cutoff score
        lo, hi = 0, n - 1
        last = k - 1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if a[mid] >= cut:
                last = mid
                lo = mid + 1
            else:
                hi = mid - 1
        tied = last - first + 1
        out.append(f"{cut} {tied}")   # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
