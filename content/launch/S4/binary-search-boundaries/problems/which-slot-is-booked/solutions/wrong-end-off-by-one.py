import sys

# Bug: an off-by-one at the end of a booking. A booking of d minutes from minute s holds minutes
# s .. s + d - 1, but this checks t <= s + d, so it also claims minute s + d, which can be free.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
s = [int(v) for v in data[2:2 + 2 * n:2]]
d = [int(v) for v in data[3:3 + 2 * n:2]]
out = []
for j in range(q):
    t = int(data[2 + 2 * n + j])
    lo, hi = 0, n - 1
    idx = -1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if s[mid] <= t:
            idx = mid
            lo = mid + 1
        else:
            hi = mid - 1
    out.append(idx + 1 if idx >= 0 and t <= s[idx] + d[idx] else 0)
sys.stdout.write("\n".join(map(str, out)) + "\n")
