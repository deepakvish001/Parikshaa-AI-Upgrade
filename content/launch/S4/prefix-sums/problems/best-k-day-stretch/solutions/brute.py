import sys

# Plainly correct: for every start s from 1 to n - k + 1, add the k days again from scratch.
# Keep the largest total; a later start replaces it only when it is strictly larger.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
p = [int(x) for x in data[2:2 + n]]
best, start = None, None
for s in range(1, n - k + 2):
    total = sum(p[s - 1:s - 1 + k])
    if best is None or total > best:
        best, start = total, s
print(best, start)
