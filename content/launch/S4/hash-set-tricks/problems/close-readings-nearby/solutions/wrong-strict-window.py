import sys

# Bug: it treats "at most k apart" as "less than k apart" (j - i < k), so an echo exactly k
# readings back is missed.
data = sys.stdin.buffer.read().split()
n, k, t = int(data[0]), int(data[1]), int(data[2])
a = [0] + [int(x) for x in data[3:3 + n]]
w = t + 1
last = {}
ans = "-1"
for j in range(1, n + 1):
    b = a[j] // w
    best = 0
    for nb in (b - 1, b, b + 1):
        i = last.get(nb, 0)
        if i > 0 and j - i < k and abs(a[i] - a[j]) <= t and i > best:
            best = i
    if best > 0:
        ans = str(best) + " " + str(j)
        break
    last[b] = j
print(ans)
