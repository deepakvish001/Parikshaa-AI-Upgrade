import sys

# Plainly correct: from every start minute, extend to the right while the highest reading minus
# the lowest reading stays at most k.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
t = [int(v) for v in data[2:2 + n]]
best = 0
for i in range(n):
    hi = lo = t[i]
    j = i
    while j < n:
        hi = max(hi, t[j])
        lo = min(lo, t[j])
        if hi - lo > k:
            break
        j += 1
    best = max(best, j - i)
print(best)
