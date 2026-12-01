import sys

# Plainly correct: for every window of k tiles, count each colour and keep the largest count.
# The repaints for that window are k minus that count.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = data[2:2 + n]
best = k
for s in range(n - k + 1):
    seen = {}
    for t in a[s:s + k]:
        seen[t] = seen.get(t, 0) + 1
    best = min(best, k - max(seen.values()))
print(best)
