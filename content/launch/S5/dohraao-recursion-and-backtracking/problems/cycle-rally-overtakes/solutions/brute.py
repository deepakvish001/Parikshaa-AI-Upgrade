import sys

# Brute force: compute every finish time and check every pair of riders.
data = sys.stdin.read().split()
n, g, dist = int(data[0]), int(data[1]), int(data[2])
f = [k * g + dist * int(data[3 + k]) for k in range(n)]
count = 0
for i in range(n):
    for j in range(i + 1, n):
        if f[i] > f[j]:
            count += 1
print(count)
