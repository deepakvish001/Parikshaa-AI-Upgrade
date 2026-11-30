import sys

# Brute force: add every d from 1 to n - 1 that divides n, then compare with n.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    n = int(data[1 + k])
    s = 0
    for d in range(1, n):
        if n % d == 0:
            s += d
    out.append("PERFECT" if s == n else "ABUNDANT" if s > n else "DEFICIENT")
print("\n".join(out))
