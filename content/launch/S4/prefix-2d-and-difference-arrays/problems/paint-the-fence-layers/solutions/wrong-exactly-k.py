import sys

# Mistake: counts the planks with exactly k coats. The statement asks for at least k, so a plank
# with more than k coats is wrongly left out.
data = sys.stdin.buffer.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
d = [0] * (n + 2)
for j in range(m):
    l, r = int(data[3 + 2 * j]), int(data[4 + 2 * j])
    d[l] += 1
    d[r + 1] -= 1
cur = 0
ans = 0
for i in range(1, n + 1):
    cur += d[i]
    if cur == k:
        ans += 1
print(ans)
