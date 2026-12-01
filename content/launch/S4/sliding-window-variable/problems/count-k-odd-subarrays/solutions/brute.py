import sys

# Plainly correct: try every stretch a[l..r], count its odd house numbers, keep those with exactly k.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
odd = [1 if int(x) % 2 != 0 else 0 for x in data[2:2 + n]]
ans = 0
for l in range(n):
    c = 0
    for r in range(l, n):
        c += odd[r]
        if c == k:
            ans += 1
print(ans)
