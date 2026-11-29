import sys

# Brute force: for each query, walk the whole list from the front and remember the latest match.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = data[2:2 + n]
for k in range(q):
    x = data[2 + n + k]
    latest = -1
    for pos in range(1, n + 1):
        if a[pos - 1] == x:
            latest = pos
    print(latest)
