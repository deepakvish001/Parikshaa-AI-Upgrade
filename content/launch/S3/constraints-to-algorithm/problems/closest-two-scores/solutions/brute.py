import sys

# Plainly correct: try every pair i < j and keep the smallest distance.
data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:1 + n]))
print(min(abs(a[i] - a[j]) for i in range(n) for j in range(i + 1, n)))
