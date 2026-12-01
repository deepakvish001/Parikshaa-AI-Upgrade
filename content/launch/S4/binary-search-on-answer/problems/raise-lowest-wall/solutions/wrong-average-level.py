import sys

# Bug: assumes every section ends at the same level and prints (sum of heights + B) // n.
# A tall section cannot be lowered, so its height is wasted in that average: whenever some
# section stays above the answer, the average is too high.
data = sys.stdin.buffer.read().split()
n, B = int(data[0]), int(data[1])
h = [int(x) for x in data[2:2 + n]]
print((sum(h) + B) // n)
