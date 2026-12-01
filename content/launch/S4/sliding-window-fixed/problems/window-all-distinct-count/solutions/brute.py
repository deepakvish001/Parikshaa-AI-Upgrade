import sys

# Plainly correct: for every window, put its k numbers in a set and check that none was lost.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
print(sum(1 for s in range(n - k + 1) if len(set(a[s:s + k])) == k))
