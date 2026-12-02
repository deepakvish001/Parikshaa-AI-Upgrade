import sys

# Mistake: adds phi(b) from b = 1, not b = 2. phi(1) = 1 counts the fraction 1/1 (or 0/1),
# which is not a proper fraction a/b with a < b, so every answer is 1 too large.
data = sys.stdin.buffer.read().split()
q = int(data[0])
ns = [int(t) for t in data[1:1 + q]]
N = max(ns)
phi = list(range(N + 1))
for p in range(2, N + 1):
    if phi[p] == p:
        for m in range(p, N + 1, p):
            phi[m] -= phi[m] // p
pre = [0] * (N + 1)
for b in range(1, N + 1):
    pre[b] = pre[b - 1] + phi[b]
print("\n".join(str(pre[n]) for n in ns))
