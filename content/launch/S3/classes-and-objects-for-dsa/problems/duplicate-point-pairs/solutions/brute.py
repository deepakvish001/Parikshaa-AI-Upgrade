import sys

# Plainly correct: check every pair i < j. O(n^2), so only for small tests.
data = sys.stdin.read().split()
n = int(data[0])
xs = [int(data[1 + 2 * i]) for i in range(n)]
ys = [int(data[2 + 2 * i]) for i in range(n)]
pairs = 0
for i in range(n):
    for j in range(i + 1, n):
        if xs[i] == xs[j] and ys[i] == ys[j]:
            pairs += 1
print(pairs)
