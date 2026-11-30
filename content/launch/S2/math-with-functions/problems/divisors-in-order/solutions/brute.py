import sys

# Brute force: try every d from 1 to n. They come out in increasing order already.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    n = int(data[1 + k])
    out.append(" ".join(str(d) for d in range(1, n + 1) if n % d == 0))
print("\n".join(out))
