import sys

# Plainly correct for small tests: list the gap of every pair i < j, sort, take the k-th.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
h = [int(v) for v in data[2:2 + n]]
gaps = sorted(abs(h[i] - h[j]) for i in range(n) for j in range(i + 1, n))
print(gaps[k - 1])
