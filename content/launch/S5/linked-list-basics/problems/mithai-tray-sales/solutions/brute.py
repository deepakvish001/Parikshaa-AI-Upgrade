import sys

# Brute force: keep the boxes in a Python list and delete index p - 1 for every sale.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, q = int(data[pos]), int(data[pos + 1])
    pos += 2
    a = data[pos:pos + n]
    pos += n
    for j in range(q):
        del a[int(data[pos + j]) - 1]
    pos += q
    out.append(" ".join(a) if a else "EMPTY")
print("\n".join(out))
