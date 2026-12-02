import sys

# Mistake: checks the final line with >= instead of >, so 2 equal loads next to each other
# count as "out of order" and a line that is fine gets NO.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    pos += 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    for r in range(k):
        a[r::k] = sorted(a[r::k])
    ok = all(not (a[i] >= a[i + 1]) for i in range(n - 1))
    out.append("YES" if ok else "NO")
print("\n".join(out))
