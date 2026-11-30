import sys

# Plainly correct: walk every round seat by seat and hand out 1, 2, 3, ... laddoos.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
a = [0] * (n + 1)
for k in range(m):
    l, r = int(data[2 + 2 * k]), int(data[3 + 2 * k])
    for j in range(l, r + 1):
        a[j] += j - l + 1
print(" ".join(map(str, a[1:])))
