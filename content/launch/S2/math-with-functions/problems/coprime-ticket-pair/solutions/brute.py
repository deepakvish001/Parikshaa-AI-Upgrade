import sys

# Brute force: try every d from 2 up to the smaller number; stop at the first
# d that divides both.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    friendly = True
    for d in range(2, min(a, b) + 1):
        if a % d == 0 and b % d == 0:
            friendly = False
            break
    out.append("YES" if friendly else "NO")
print("\n".join(out))
