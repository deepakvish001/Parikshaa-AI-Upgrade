import sys

# Plainly correct, for small inputs: try every pair (i, j), really swap, and compare the totals.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
b = [int(x) for x in data[2 + n:2 + n + m]]
sa, sb = sum(a), sum(b)
ans = "-1"
for i in range(n):
    for j in range(m):
        if sa - a[i] + b[j] == sb - b[j] + a[i]:
            ans = "%d %d" % (i + 1, j + 1)
            break
    if ans != "-1":
        break
print(ans)
