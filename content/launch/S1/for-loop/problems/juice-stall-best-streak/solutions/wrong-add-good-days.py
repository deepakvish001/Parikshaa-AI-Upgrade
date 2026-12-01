import sys

data = sys.stdin.read().split()
n = int(data[0])
total = 0
biggest = -1000000001
for i in range(1, n + 1):
    x = int(data[i])
    if x > 0:
        total += x            # adds every good day, even when bad days sit between them
    if x > biggest:
        biggest = x
print(total if total > 0 else biggest)
