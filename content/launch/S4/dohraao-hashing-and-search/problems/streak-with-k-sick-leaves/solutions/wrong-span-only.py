import sys

# Bug: prints the length of the longest window, d[r] - d[l] + 1, and forgets the certificates that
# are not needed inside it. Those can still be used on the days right after the run.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
d = sorted(set(int(x) for x in data[2:2 + n]))
best = 0
l = 0
for r in range(len(d)):
    while (d[r] - d[l]) - (r - l) > k:
        l += 1
    best = max(best, d[r] - d[l] + 1)
print(best)
