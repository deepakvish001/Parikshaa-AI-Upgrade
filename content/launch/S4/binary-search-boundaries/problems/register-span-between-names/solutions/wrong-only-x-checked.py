import sys

# Wrong: checks that x is in the book but forgets to check y. When y is missing it still counts
# up to the last line with a name before y.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = data[2:2 + n]
out = []
pos = 2 + n
for _ in range(q):
    x, y = data[pos], data[pos + 1]
    pos += 2
    lo, hi, f = 0, n - 1, n
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] >= x:
            f = mid
            hi = mid - 1
        else:
            lo = mid + 1
    lo, hi, l = 0, n - 1, -1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] <= y:
            l = mid
            lo = mid + 1
        else:
            hi = mid - 1
    if f < n and a[f] == x:
        out.append(l - f + 1)
    else:
        out.append(0)
print("\n".join(map(str, out)))
