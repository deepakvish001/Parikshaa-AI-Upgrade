import sys

# Mistake: checks only the lower bound n(n+1)/2, as if tickets could be any size. It prints
# 1, 2, ..., n - 1 and puts the rest on the last ticket, which can go far above 10^9.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for c in range(1, t + 1):
    n, s = int(data[2 * c - 1]), int(data[2 * c])
    low = n * (n + 1) // 2
    if s < low:
        out.append("-1")
    else:
        a = list(range(1, n)) + [s - (n - 1) * n // 2]
        out.append(" ".join(map(str, a)))
print("\n".join(out))
