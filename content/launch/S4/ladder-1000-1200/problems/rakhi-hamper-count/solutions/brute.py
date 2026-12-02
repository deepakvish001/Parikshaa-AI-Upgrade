import sys

# Plainly correct: try x = 1, 2, 3, ... hampers and stop at the first x that needs more than k
# bought units. Only for tests with a small answer.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
b = [int(v) for v in data[2 + n:2 + 2 * n]]
x = 0
while sum(max(0, a[i] * (x + 1) - b[i]) for i in range(n)) <= k:
    x += 1
print(x)
