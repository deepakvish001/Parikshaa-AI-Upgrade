import sys

# Mistake: checks only the blocks that start at plot 1 (every proper prefix must be > 0) and
# forgets the blocks that end at plot n, so a bad last stretch goes unnoticed.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    s = 0
    ok = True
    for i in range(n - 1):
        s += a[i]
        if s <= 0:
            ok = False
    out.append("YES" if ok else "NO")
print("\n".join(out))
