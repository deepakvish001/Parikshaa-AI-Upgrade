# One flat loop over all n * n ordered slots (a, b) instead of 2 nested loops; a slot is a match
# only when a < b. The totals come from the formulas n(n - 1)/2 and (n - 1)(n - 2)/2, not from counters.
import sys

n, k = (int(x) for x in sys.stdin.read().split()[:2])
lines = []
for idx in range(n * n):
    a, b = idx // n + 1, idx % n + 1
    if a < b:
        lines.append(f"{a} vs {b}")
lines.append(str(n * (n - 1) // 2))
for idx in range(n * n):
    a, b = idx // n + 1, idx % n + 1
    if a < b and a != k and b != k:
        lines.append(f"{a} vs {b}")
lines.append(str((n - 1) * (n - 2) // 2))
print("\n".join(lines))
