import sys

# Bug: searches for the first stop r that the card can NOT pay for (p[r] > p[l] + B) and prints that r,
# 1 stop too far; when every stop is affordable it prints n. The answer is the stop just before it.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
f = [0] + [int(x) for x in data[2:2 + n - 1]]
p = [0] * (n + 1)
for i in range(2, n + 1):
    p[i] = p[i - 1] + f[i - 1]
out = []
pos = 2 + n - 1
for _ in range(q):
    l, b = int(data[pos]), int(data[pos + 1])
    pos += 2
    lim = p[l] + b
    lo, hi, ans = l, n, n
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if p[mid] > lim:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    out.append(ans)
sys.stdout.write("\n".join(map(str, out)) + "\n")
