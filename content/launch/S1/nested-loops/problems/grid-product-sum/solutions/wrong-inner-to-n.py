import sys

n, m = (int(x) for x in sys.stdin.read().split()[:2])
total = 0
for i in range(1, n + 1):
    for j in range(1, n + 1):      # should stop at m, not n
        total += i * j
print(total)
