import sys

# Bug: prints mid, the 0-based index, instead of the seat number mid + 1.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
r = [int(v) for v in data[2:2 + n]]
out = []
for k in range(q):
    x = int(data[2 + n + k])
    lo, hi = 0, n - 1
    pos = -1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if r[mid] == x:
            pos = mid
            break
        if r[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    out.append(str(pos))
sys.stdout.write("\n".join(out) + "\n")
