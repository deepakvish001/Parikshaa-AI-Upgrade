import sys

# Plainly correct: try every start and every end, keep a running total, and remember the
# longest stretch whose total is at most S.
data = sys.stdin.read().split()
n, S = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
ans = 0
for l in range(n):
    total = 0
    for r in range(l, n):
        total += a[r]
        if total <= S and r - l + 1 > ans:
            ans = r - l + 1
print(ans)
