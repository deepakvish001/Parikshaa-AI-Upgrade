import sys

# Brute force: for every operation build a whole new list, checking every position
# against l..r. Then use the built-in min and max.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
pos = 2 + n
for _ in range(q):
    l, r, x = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    a = [a[i] + x if l <= i + 1 <= r else a[i] for i in range(n)]
print(" ".join(map(str, a)))
print(min(a), max(a))
