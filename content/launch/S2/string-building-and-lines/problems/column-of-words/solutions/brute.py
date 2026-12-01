import sys

# Brute force: split every line, find m, then for each j = 0..m-1 scan every line
# and take its j-th word if it has one.
data = sys.stdin.read().split("\n")
n = int(data[0])
words = [data[1 + k].split() for k in range(n)]
m = max(len(w) for w in words)
out = []
for j in range(m):
    out.append(" ".join(w[j] for w in words if j < len(w)))
print("\n".join(out))
