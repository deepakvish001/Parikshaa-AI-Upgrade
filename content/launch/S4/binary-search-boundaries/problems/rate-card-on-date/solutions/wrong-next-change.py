import sys

# Wrong: searches for the first change on or after day t (a lower bound) instead of the last change on
# or before it. On a change day that is the same change, but between 2 changes it picks the next one,
# a rate that has not started yet.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
d = [int(data[2 + 2 * i]) for i in range(n)]
r = [int(data[3 + 2 * i]) for i in range(n)]
out = []
for k in range(q):
    t = int(data[2 + 2 * n + k])
    lo, hi, idx = 0, n - 1, -1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if d[mid] >= t:
            idx = mid
            hi = mid - 1
        else:
            lo = mid + 1
    out.append(r[idx] if idx >= 0 else -1)
sys.stdout.write("\n".join(map(str, out)) + "\n")
