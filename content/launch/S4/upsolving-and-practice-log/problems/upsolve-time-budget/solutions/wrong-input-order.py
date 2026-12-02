import sys

# Bug: takes the problems in the order of the list and stops at the first one that does not
# fit. It never sorts, so a long problem early in the list blocks many short ones after it.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
t = [int(x) for x in data[2:2 + n]]
pre = [0] * (n + 1)
for k in range(1, n + 1):
    pre[k] = pre[k - 1] + t[k - 1]
out = []
pos = 2 + n
for _ in range(q):
    b = int(data[pos])
    pos += 1
    lo, hi, ans = 0, n, -1
    while lo <= hi:
        mid = (lo + hi) // 2
        if pre[mid] <= b:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    out.append(f"{ans} {pre[ans]}")
sys.stdout.write("\n".join(out) + "\n")
