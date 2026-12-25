import sys


data = sys.stdin.read().split()
p, b, n = int(data[0]), int(data[1]), int(data[2])
total = 0
for _ in range(n):
    total += p
    total += b
print(total)
