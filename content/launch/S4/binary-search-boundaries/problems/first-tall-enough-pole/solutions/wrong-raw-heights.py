import sys

# Wrong: runs "first true" straight on the heights. They are in road order, not sorted, so
# "a[mid] >= h" is not false-then-true along the road, and the halving throws away the half that
# holds the first tall pole.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
out = []
for k in range(q):
    h = int(data[2 + n + k])
    lo, hi, ans = 0, n - 1, -1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] >= h:
            ans = mid + 1
            hi = mid - 1
        else:
            lo = mid + 1
    out.append(ans)
sys.stdout.write("\n".join(map(str, out)) + "\n")
