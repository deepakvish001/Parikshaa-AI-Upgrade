import sys

# Brute force: try every stretch l..r with a running total. O(n^2).
data = sys.stdin.read().split()
n, L, R = int(data[0]), int(data[1]), int(data[2])
a = [int(x) for x in data[3:3 + n]]
count = 0
for l in range(n):
    s = 0
    for r in range(l, n):
        s += a[r]
        if L <= s <= R:
            count += 1
print(count)
