import sys

# Brute force: two loops, down from n to 1 and then up from 2 to n.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(1, t + 1):
    n = int(data[i])
    bells = [k for k in range(n, 0, -1)] + [k for k in range(2, n + 1)]
    out.append(" ".join(map(str, bells)))
print("\n".join(out))
