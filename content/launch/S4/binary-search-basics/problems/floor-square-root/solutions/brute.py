import math
import sys

# Plainly correct and independent of the binary search: Python's math.isqrt works on exact integers,
# so it returns the largest r with r * r <= x for any size of x. (Counting r up one by one is the
# textbook brute force, but it needs up to 10^9 steps for one x.)
data = sys.stdin.read().split()
q = int(data[0])
print("\n".join(str(math.isqrt(int(x))) for x in data[1:1 + q]))
