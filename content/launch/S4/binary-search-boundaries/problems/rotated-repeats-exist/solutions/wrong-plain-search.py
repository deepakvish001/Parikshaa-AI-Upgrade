import sys

# Bug: forgets that the list is turned and runs the plain binary search over the whole list,
# as if it were sorted. A turned list is not sorted, so the search goes the wrong way.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
out = []
for k in range(q):
    x = int(data[2 + n + k])
    lo, hi = 0, n - 1
    found = False
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] == x:
            found = True
            break
        if a[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    out.append("YES" if found else "NO")
sys.stdout.write("\n".join(out) + "\n")
