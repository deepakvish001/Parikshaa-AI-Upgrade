import sys

# Plainly correct: try every block l..r except the whole strip, with running sums, and check that
# the whole strip earns strictly more than each of them.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    total = sum(a)
    ok = True
    for l in range(n):
        s = 0
        for r in range(l, n):
            s += a[r]
            if (l, r) != (0, n - 1) and s >= total:
                ok = False
    out.append("YES" if ok else "NO")
print("\n".join(out))
