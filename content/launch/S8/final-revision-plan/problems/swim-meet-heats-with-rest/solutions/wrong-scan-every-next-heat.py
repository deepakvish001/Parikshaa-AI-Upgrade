import sys

data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
p, r = data[2::2], data[3::2]
fewer = [0] * n
for swims in range(k):
    row = [p[i] + max((fewer[j] for j in range(i + r[i] + 1, n)), default=0) for i in range(n)]
    fewer = row
print(max(fewer))
