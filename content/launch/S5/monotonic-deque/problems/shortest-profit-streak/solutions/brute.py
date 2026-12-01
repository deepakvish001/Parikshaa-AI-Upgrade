import sys

# Brute force: every streak l..r with a running sum; keep the shortest, the earliest on ties.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    pos += 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    best = None
    for l in range(n):
        s = 0
        for r in range(l, n):
            s += a[r]
            if s >= k:
                cand = (r - l + 1, l + 1)
                if best is None or cand < best:
                    best = cand
                break
    out.append("-1" if best is None else f"{best[0]} {best[1]}")
print("\n".join(out))
