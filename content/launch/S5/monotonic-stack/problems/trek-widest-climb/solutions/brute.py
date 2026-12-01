import sys

# Checks every pair i < j.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    n = int(data[pos])
    a = [int(v) for v in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    best = 0
    for i in range(n):
        for j in range(i + 1, n):
            if a[i] <= a[j]:
                best = max(best, j - i)
    print(best)
