import sys

# Plainly correct: for every plank, count the painters whose range covers it, then compare with k.
data = sys.stdin.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
ps = [(int(data[3 + 2 * j]), int(data[4 + 2 * j])) for j in range(m)]
ans = 0
for plank in range(1, n + 1):
    coats = sum(1 for l, r in ps if l <= plank <= r)
    if coats >= k:
        ans += 1
print(ans)
