import sys

# Bug: prints the seat from the "bit is 1" group first and the other second. That group's seat is
# not always the smaller one, so the 2 numbers are sometimes printed in decreasing order.
data = sys.stdin.buffer.read().split()
n = int(data[0])
b = [int(x) for x in data[1:n - 1]]
both = 0
for k in range(1, n + 1):
    both ^= k
for v in b:
    both ^= v
low = both & -both
g = 0
for k in range(1, n + 1):
    if k & low:
        g ^= k
for v in b:
    if v & low:
        g ^= v
print(g, both ^ g)
