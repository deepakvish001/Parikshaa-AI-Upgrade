import sys

# Tempting: d = (SA - SB) // 2 and look for a[i] - b[j] = d, without checking that SA - SB is
# even. When the difference is odd no swap can work (a swap changes the difference by an even
# amount), but this still finds a pair for the rounded d and prints it.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
b = [int(x) for x in data[2 + n:2 + n + m]]
d = (sum(a) - sum(b)) // 2
first = {}
for j in range(m):
    if b[j] not in first:
        first[b[j]] = j + 1
ans = "-1"
for i in range(n):
    if a[i] - d in first:
        ans = "%d %d" % (i + 1, first[a[i] - d])
        break
print(ans)
