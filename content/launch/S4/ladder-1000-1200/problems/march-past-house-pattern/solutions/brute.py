import sys

# Plainly correct: for every group of k neighbours and every way the endless line can start,
# count the shirts that differ, from scratch.
data = sys.stdin.read().split()
n, k, s = int(data[0]), int(data[1]), data[2]
pat = "AJP"
best = k
for j in range(n - k + 1):
    for o in range(3):
        c = sum(1 for t in range(k) if s[j + t] != pat[(t + o) % 3])
        best = min(best, c)
print(best)
