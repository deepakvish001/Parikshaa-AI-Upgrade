import sys

# Brute force: the same passes, written in the plainest way. Each pass copies the rest of the list,
# finds its smallest value with min(), then finds where that value first appears with a second scan.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
lines = []
for i in range(n - 1):
    rest = a[i:]
    m = min(rest)
    j = i + rest.index(m)  # index() returns the first place, so equal values keep the first minimum
    if j != i:
        a[i], a[j] = a[j], a[i]
        lines.append(f"{i + 1} {j + 1}")
lines.append(str(len(lines)))
print("\n".join(lines))
