import sys

# Plainly correct: try every non-empty subset as a bitmask and add up its invoices.
# 2^n * n steps: only held to the small tests.
data = sys.stdin.read().split()
n, t = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
found = False
for mask in range(1, 1 << n):
    total = 0
    for i in range(n):
        if mask >> i & 1:
            total += a[i]
    if total == t:
        found = True
        break
print("YES" if found else "NO")
