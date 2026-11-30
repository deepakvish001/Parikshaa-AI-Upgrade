import sys

# Plainly correct and free of floats: binary search for the largest k with k * k <= n.
# Python integers are exact, so this checks the float guess of the reference on every test.
data = sys.stdin.read().split()
t = int(data[0])
lines = []
for i in range(t):
    n = int(data[1 + i])
    lo, hi = 0, 10 ** 9 + 1
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if mid * mid <= n:
            lo = mid
        else:
            hi = mid - 1
    lines.append(str(lo))
print("\n".join(lines))
