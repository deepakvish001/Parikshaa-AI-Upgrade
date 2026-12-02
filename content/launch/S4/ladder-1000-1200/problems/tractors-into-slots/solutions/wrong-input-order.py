import sys

# Mistake: sends tractor i (in input order) to slot i, without putting the positions in order
# first, so tractors cross each other and drive further than needed.
data = sys.stdin.buffer.read().split()
n = int(data[0])
x = [int(v) for v in data[1:1 + n]]
print(sum(abs(x[i] - (i + 1)) for i in range(n)))
