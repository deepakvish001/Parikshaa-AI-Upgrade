import sys

# Every combo l..r with length at most W, with a running minimum.
data = sys.stdin.read().split()
n, W = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
total = 0
for l in range(n):
    low = a[l]
    for r in range(l, min(n, l + W)):
        low = min(low, a[r])
        total += low
print(total)
