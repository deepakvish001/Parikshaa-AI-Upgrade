import sys

# Bug: fills every column up to the tallest column of the whole roof. Water outside the tallest
# column has only 1 wall, and it spills off the roof's edge; this counts it anyway.
data = sys.stdin.buffer.read().split()
n = int(data[0])
h = [int(x) for x in data[1:1 + n]]
top = max(h)
print(sum(top - x for x in h))
