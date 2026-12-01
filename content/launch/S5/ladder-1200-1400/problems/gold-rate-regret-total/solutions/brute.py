import sys

data = sys.stdin.read().split()
n = int(data[0])
p = [int(v) for v in data[1:1 + n]]
total = 0
for i in range(n):
    for j in range(i + 1, n):
        if p[i] > p[j]:
            total += p[i] - p[j]
print(total)
