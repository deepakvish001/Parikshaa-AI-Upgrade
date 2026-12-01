import sys

# Bug: moves the window right on a tie (x - a[L] < a[L + k] - x instead of <=), so when 2 stalls are equally
# far it keeps the one with the larger position, but the statement says the smaller position is closer.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
out = []
pos = 2 + n
for _ in range(q):
    x, k = int(data[pos]), int(data[pos + 1])
    pos += 2
    lo, hi, ans = 0, n - k - 1, n - k
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if x - a[mid] < a[mid + k] - x:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    out.append(" ".join(map(str, a[ans:ans + k])))
sys.stdout.write("\n".join(out) + "\n")
