import sys

# Brute force: walk i from 0 up to the length of the longer word and take a[i], then b[i],
# each only if that word still has a letter at index i.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = data[1 + 2 * k], data[2 + 2 * k]
    parts = []
    for i in range(max(len(a), len(b))):
        if i < len(a):
            parts.append(a[i])
        if i < len(b):
            parts.append(b[i])
    out.append("".join(parts))
print("\n".join(out))
