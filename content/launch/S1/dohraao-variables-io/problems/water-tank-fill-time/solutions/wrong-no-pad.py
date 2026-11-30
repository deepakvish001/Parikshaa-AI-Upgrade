import sys

data = sys.stdin.read().split()
C, a, b = int(data[0]), int(data[1]), int(data[2])
net = a - b
T = (C + net - 1) // net
print(T)
print(f"{T // 60}:{T % 60}")     # no zero padding: 185 minutes prints 3:5 instead of 3:05
