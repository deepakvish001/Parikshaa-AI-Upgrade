import sys

# Try every pair i < j: the simplest correct idea, O(n^2).
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
ans = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] + a[j] == k:
            ans += 1
print(ans)
