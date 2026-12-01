import sys

# Bug: finds the top, but then searches only the rising side h[0..p]. A height that is only on
# the falling side prints -1, and a height on both sides prints only its first board.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
h = [int(x) for x in data[2:2 + n]]
lo, hi, p = 0, n - 2, n - 1
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if h[mid] > h[mid + 1]:
        p = mid
        hi = mid - 1
    else:
        lo = mid + 1
out = []
for k in range(q):
    x = int(data[2 + n + k])
    ans = -1
    lo, hi = 0, p
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if h[mid] == x:
            ans = mid + 1
            break
        if h[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    out.append(str(ans))
sys.stdout.write("\n".join(out) + "\n")
