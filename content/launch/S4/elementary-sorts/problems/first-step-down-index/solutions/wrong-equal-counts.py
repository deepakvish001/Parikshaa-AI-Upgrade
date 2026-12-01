import sys

data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
ans = 0
for i in range(1, n):
    if a[i - 1] >= a[i]:  # BUG: equal neighbours are not a step down
        ans = i
        break
print(ans)
