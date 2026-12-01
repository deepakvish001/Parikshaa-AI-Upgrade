import sys

# Plainly correct: min() finds the lightest weight of the rest, index() finds its first (leftmost) place.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
lines = []
for i in range(n - 1):
    m = a.index(min(a[i:]), i)
    a[i], a[m] = a[m], a[i]
    lines.append(" ".join(str(x) for x in a))
print("\n".join(lines))
