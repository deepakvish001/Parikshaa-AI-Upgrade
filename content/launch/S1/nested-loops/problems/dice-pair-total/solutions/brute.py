# No loops at all: x must satisfy 1 <= x <= a and 1 <= s - x <= b,
# so x runs from max(1, s - b) to min(a, s - 1). Count the whole numbers in that range.
import sys

a, b, s = (int(x) for x in sys.stdin.read().split()[:3])
low = max(1, s - b)
high = min(a, s - 1)
print(max(0, high - low + 1))
