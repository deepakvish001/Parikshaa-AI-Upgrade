import sys

# Bug: prints the first contest whose rating is at least t, and never checks that the rating
# stays there. A later drop below t is missed.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
rating = [int(x) for x in data[2:2 + n]]
best_so_far = []   # prefix maximums, so a binary search works
m = -1
for x in rating:
    m = max(m, x)
    best_so_far.append(m)
out = []
for k in range(q):
    t = int(data[2 + n + k])
    lo, hi, ans = 0, n - 1, -2
    while lo <= hi:
        mid = (lo + hi) // 2
        if best_so_far[mid] >= t:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    out.append(ans + 1)
sys.stdout.write("\n".join(map(str, out)) + "\n")
