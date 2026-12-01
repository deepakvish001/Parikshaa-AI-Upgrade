import sys

# Plainly correct: for each j from left to right, look back at i = j - 1, j - 2, ..., j - k and stop at
# the first close reading. The first j that has one is the answer, and looking back from j - 1 finds
# the largest i for it.
data = sys.stdin.read().split()
n, k, t = int(data[0]), int(data[1]), int(data[2])
a = [0] + [int(x) for x in data[3:3 + n]]
for j in range(1, n + 1):
    for i in range(j - 1, max(0, j - k - 1), -1):
        if abs(a[i] - a[j]) <= t:
            print(i, j)
            sys.exit(0)
print(-1)
