import sys

# Mistake: takes the middle element of the input as it came, without sorting first.
data = sys.stdin.buffer.read().split()
n = int(data[0])
x = [int(t) for t in data[1:1 + n]]
p = x[(n - 1) // 2]
total = sum(abs(v - p) for v in x)
print(total, p)
