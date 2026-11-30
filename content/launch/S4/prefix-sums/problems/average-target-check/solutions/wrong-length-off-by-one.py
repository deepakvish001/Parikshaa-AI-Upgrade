import sys

# Bug: the number of days from l to r is taken as r - l instead of r - l + 1. The needed
# total k * (r - l) is then too small by k, so ranges just under the target get YES.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
pre = [0] * (n + 1)
for i in range(1, n + 1):
    pre[i] = pre[i - 1] + int(data[1 + i])
out = []
pos = 2 + n
for _ in range(q):
    l, r, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    total = pre[r] - pre[l - 1]
    out.append("YES" if total >= k * (r - l) else "NO")
sys.stdout.write("\n".join(out) + "\n")
