import sys

# Bug: counts the free numbers before a[i] as a[i] - i instead of a[i] - i - 1 (it forgets that
# a[i] itself is not free), so it thinks there is 1 more free number than there is.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
out = []
for j in range(q):
    k = int(data[2 + n + j])
    lo, hi, ans = 0, n - 1, n
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] - mid >= k:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    out.append(k + ans)
sys.stdout.write("\n".join(map(str, out)) + "\n")
