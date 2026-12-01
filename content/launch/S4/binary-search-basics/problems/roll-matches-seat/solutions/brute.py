import sys

# Plainly correct: walk the seats from 1 to n and stop at the first card equal to its seat.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
ans = -1
for i in range(1, n + 1):
    if a[i - 1] == i:
        ans = i
        break
print(ans)
