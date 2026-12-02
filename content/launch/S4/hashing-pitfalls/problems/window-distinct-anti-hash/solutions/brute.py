import sys

# For every window, build a set of its cards from scratch: O(n * w), the simplest correct idea.
data = sys.stdin.read().split()
n, w = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
print("\n".join(str(len(set(a[s:s + w]))) for s in range(n - w + 1)))
