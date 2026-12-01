import sys

# Bug: forgets the case where every number 1..n is a label. The scan finds no gap, and the program prints n,
# the last number it checked, instead of n + 1.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
for i in range(n):
    while 1 <= a[i] <= n and a[a[i] - 1] != a[i]:
        j = a[i] - 1
        a[i], a[j] = a[j], a[i]
ans = n
for i in range(n):
    if a[i] != i + 1:
        ans = i + 1
        break
print(ans)
