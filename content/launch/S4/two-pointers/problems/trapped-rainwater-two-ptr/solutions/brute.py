import sys

# Plainly correct: for every column, find the tallest column on its left (itself included) and on
# its right (itself included); the water stands up to the lower of the 2.
data = sys.stdin.read().split()
n = int(data[0])
h = [int(x) for x in data[1:1 + n]]
water = 0
for i in range(n):
    level = min(max(h[:i + 1]), max(h[i:]))
    water += level - h[i]
print(water)
