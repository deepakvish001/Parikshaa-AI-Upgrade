import sys

# Checks every pair i < j: correct, but about n^2 / 2 = 2.45 * 10^9 checks for n = 7 * 10^4.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
count = 0
for i in range(n):
    x = a[i]
    for j in range(i + 1, n):
        if x > a[j]:
            count += 1
print(count)
