import sys

data = sys.stdin.read().split()
a, L = int(data[0]), int(data[1])
k = 1
p = a
while p < L:       # stops when p >= L, so it finds the first power that is AT LEAST L, not above it
    p = p * a
    k = k + 1
print(k)
