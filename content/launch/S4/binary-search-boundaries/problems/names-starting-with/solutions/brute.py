import sys

# Plainly correct: for each prefix, look at every name and count the ones that start with it.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = data[2:2 + n]
out = []
for k in range(q):
    p = data[2 + n + k]
    out.append(sum(1 for w in a if w.startswith(p)))
print("\n".join(map(str, out)))
