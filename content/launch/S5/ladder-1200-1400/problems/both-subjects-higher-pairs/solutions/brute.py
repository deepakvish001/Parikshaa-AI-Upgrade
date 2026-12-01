import sys

# Brute force: every pair of students, in both orders.
data = sys.stdin.read().split()
n = int(data[0])
m = [int(data[1 + 2 * i]) for i in range(n)]
s = [int(data[2 + 2 * i]) for i in range(n)]
total = 0
for i in range(n):
    for j in range(n):
        if m[i] < m[j] and s[i] < s[j]:
            total += 1
print(total)
