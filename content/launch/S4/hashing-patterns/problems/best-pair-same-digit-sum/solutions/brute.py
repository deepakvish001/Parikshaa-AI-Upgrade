import sys

# Plainly correct: try every pair i < j, and keep the largest sum among pairs with equal digit sums.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
ds = [sum(map(int, str(x))) for x in a]
ans = -1
for i in range(n):
    for j in range(i + 1, n):
        if ds[i] == ds[j]:
            ans = max(ans, a[i] + a[j])
print(ans)
