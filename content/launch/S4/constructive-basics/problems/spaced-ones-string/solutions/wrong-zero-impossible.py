import sys

# Mistake: treats k = 0 as "nothing to place, so no answer" and prints -1. But a row with every
# slot empty has no 2 scooters side by side, so 000... is valid.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for c in range(1, t + 1):
    n, k = int(data[2 * c - 1]), int(data[2 * c])
    if k == 0 or k > (n + 1) // 2:
        out.append("-1")
    else:
        out.append(("10" * k + "0" * n)[:n])
print("\n".join(out))
