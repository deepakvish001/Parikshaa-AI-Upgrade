import sys

# Brute force: Python's sorted() is stable, so sorting the slip numbers by room number keeps equal rooms
# in wire order. No link is changed.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    v = [0] + [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    out.append(" ".join(map(str, sorted(range(1, n + 1), key=lambda i: v[i]))))
print("\n".join(out))
