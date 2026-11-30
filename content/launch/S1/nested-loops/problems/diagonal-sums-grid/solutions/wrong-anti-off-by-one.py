import sys

n = int(sys.stdin.read().split()[0])
total = 0
for i in range(1, n + 1):
    for j in range(1, n + 1):
        if i == j or j == n - i:             # should be j == n + 1 - i: the rope is 1 tile to the left
            total += (i * j) % 10
print(total)
