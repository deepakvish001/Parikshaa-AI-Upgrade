import sys

# Wrong: uses the 2 bounds of p itself, "first name >= p" and "first name > p". That counts only the
# names equal to p, not the longer names that start with p.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = data[2:2 + n]
out = []
for k in range(q):
    p = data[2 + n + k]
    lo, hi, L = 0, n - 1, n
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] >= p:
            L = mid
            hi = mid - 1
        else:
            lo = mid + 1
    lo, hi, R = 0, n - 1, n
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] > p:
            R = mid
            hi = mid - 1
        else:
            lo = mid + 1
    out.append(R - L)
print("\n".join(map(str, out)))
