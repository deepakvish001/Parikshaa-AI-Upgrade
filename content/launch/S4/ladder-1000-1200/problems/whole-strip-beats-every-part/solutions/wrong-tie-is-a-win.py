import sys

# Mistake: runs the best-block search over the whole strip and says YES when the best block total
# equals the whole strip's total. But another block with the same total is a tie, and a tie is
# not "strictly more", so the answer must be NO.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    total = sum(a)
    best, cur = a[0], 0
    for x in a:
        cur = max(x, cur + x)
        best = max(best, cur)
    out.append("YES" if best == total else "NO")
print("\n".join(out))
