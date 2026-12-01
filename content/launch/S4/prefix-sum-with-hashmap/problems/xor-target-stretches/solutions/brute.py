import sys

# Plainly correct: try every stretch l..r, XOR its codes with a running value, and count the
# stretches whose XOR is x.
data = sys.stdin.read().split()
n, x = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
ans = 0
for l in range(n):
    cur = 0
    for r in range(l, n):
        cur ^= a[r]
        if cur == x:
            ans += 1
print(ans)
