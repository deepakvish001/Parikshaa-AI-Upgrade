import sys


data = [int(x) for x in sys.stdin.read().split()]
n = data[0]
count = [0] * (n + 1)
queue = [1]
for p in queue:
    a, b = data[2 * p - 1], data[2 * p]
    if a:
        count[a] = count[p] + 1
        queue.append(a)
    if b:
        count[b] = count[p]
        queue.append(b)
print(*count[1:])
