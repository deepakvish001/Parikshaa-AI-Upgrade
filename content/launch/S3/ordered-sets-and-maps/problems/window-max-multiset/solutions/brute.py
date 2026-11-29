import sys

# Plainly correct: for every window, take max and min of its k values. O(n * k), fine for the
# small tests. Python ints never overflow.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(t) for t in data[2:2 + n]]
print(" ".join(str(max(a[s:s + k]) - min(a[s:s + k])) for s in range(n - k + 1)))
