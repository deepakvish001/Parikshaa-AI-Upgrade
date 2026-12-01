import sys

# Mistake: meets at the average position (rounded down), as if "the centre" meant the mean.
# The mean is best for squared distances; for plain distances the median is best.
data = sys.stdin.buffer.read().split()
n = int(data[0])
x = [int(t) for t in data[1:1 + n]]
p = sum(x) // n
total = sum(abs(v - p) for v in x)
print(total, p)
