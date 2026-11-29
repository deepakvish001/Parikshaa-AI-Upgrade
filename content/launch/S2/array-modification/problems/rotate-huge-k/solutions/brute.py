import sys

# Brute force: reduce k, then copy into a new list with the index rule of a left turn.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k, d = int(data[pos]), int(data[pos + 1]), data[pos + 2]
    a = data[pos + 3:pos + 3 + n]
    pos += 3 + n
    s = k % n
    if d == "R":
        s = (n - s) % n
    b = [None] * n
    for i in range(n):
        b[(i - s + n) % n] = a[i]
    out.append(" ".join(b))
print("\n".join(out))
