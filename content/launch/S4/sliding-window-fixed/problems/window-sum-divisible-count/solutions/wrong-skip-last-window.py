import sys

# Bug: checks the first window, then slides with "for i in range(k, n - 1)", one step short, so the
# window that ends on the last day is never checked. There are n - k + 1 windows, not n - k.
data = sys.stdin.read().split()
n, k, m, r = int(data[0]), int(data[1]), int(data[2]), int(data[3])
p = [int(x) for x in data[4:4 + n]]
s = sum(p[:k])
count = 1 if s % m == r else 0
for i in range(k, n - 1):
    s += p[i] - p[i - k]
    if s % m == r:
        count += 1
print(count)
