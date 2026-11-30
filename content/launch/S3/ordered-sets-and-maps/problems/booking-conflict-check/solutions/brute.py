import sys

# Plainly correct: compare every request with every accepted booking. [l, r) and [a, b)
# overlap exactly when l < b and a < r. O(n^2), fine for the small tests.
data = sys.stdin.read().split()
n = int(data[0])
booked = []
lines = []
for j in range(n):
    l, r = int(data[1 + 2 * j]), int(data[2 + 2 * j])
    if any(l < b and a < r for a, b in booked):
        lines.append("REJECT")
    else:
        booked.append((l, r))
        lines.append("ACCEPT")
print("\n".join(lines))
