import sys

# Mistake: files each pair under its left student and answers pre[r] - pre[l - 1], as for a plain
# range total. That also counts the pair (r, r + 1), whose right student is outside l..r.
data = sys.stdin.buffer.read().split()
s = data[0].decode()
n = len(s)
q = int(data[1])
c = [0] * (n + 1)  # c[i] = 1 when students i and i + 1 match (1-based), c[n] = 0
for i in range(1, n):
    c[i] = 1 if s[i - 1] == s[i] else 0
pre = [0] * (n + 1)
for i in range(1, n + 1):
    pre[i] = pre[i - 1] + c[i]
out = []
for k in range(q):
    l, r = int(data[2 + 2 * k]), int(data[3 + 2 * k])
    out.append(pre[r] - pre[l - 1])
print("\n".join(map(str, out)))
