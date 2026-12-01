import sys

# Brute force: keep the row as a plain list; every round scan all neighbour pairs for the
# smallest sum (the first one on ties), join them, and repeat. O(n^2).
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
total = 0
while len(a) > 1:
    best = 0
    for i in range(1, len(a) - 1):
        if a[i] + a[i + 1] < a[best] + a[best + 1]:
            best = i
    s = a[best] + a[best + 1]
    total += s
    a[best:best + 2] = [s]
print(total)
