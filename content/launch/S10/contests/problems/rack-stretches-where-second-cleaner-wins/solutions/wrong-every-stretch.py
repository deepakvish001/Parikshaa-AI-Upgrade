import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
value = [f % (k + 1) for f, k in zip(data[1:n + 1], data[n + 1:])]
count = 0
for left in range(n):
    acc = 0
    for right in range(left, n):
        acc ^= value[right]
        count += acc == 0
print(count)
