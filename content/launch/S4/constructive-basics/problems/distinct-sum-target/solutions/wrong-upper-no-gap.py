import sys

# Mistake: takes the upper bound as n * 10^9, forgetting that the tickets must be different, so
# they cannot all be 10^9. When s is above the true bound it still prints tickets, whose total
# falls short of s, instead of -1.
CAP = 10**9
data = sys.stdin.read().split()
t = int(data[0])
out = []
for c in range(1, t + 1):
    n, s = int(data[2 * c - 1]), int(data[2 * c])
    low = n * (n + 1) // 2
    if s < low or s > n * CAP:
        out.append("-1")
        continue
    a = list(range(1, n + 1))
    extra = s - low
    for i in range(n, 0, -1):
        add = min(extra, CAP - (n - i) - a[i - 1])
        a[i - 1] += add
        extra -= add
    out.append(" ".join(map(str, a)))
print("\n".join(out))
