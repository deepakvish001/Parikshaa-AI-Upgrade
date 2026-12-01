import sys

# Brute force: compare character by character, with an explicit index check.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    w, p = data[1 + 2 * k], data[2 + 2 * k]
    n, m = len(w), len(p)
    a = m <= n and all(w[i] == p[i] for i in range(m))
    b = m <= n and all(w[n - m + i] == p[i] for i in range(m))
    out.append("BOTH" if a and b else "START" if a else "END" if b else "NONE")
print("\n".join(out))
