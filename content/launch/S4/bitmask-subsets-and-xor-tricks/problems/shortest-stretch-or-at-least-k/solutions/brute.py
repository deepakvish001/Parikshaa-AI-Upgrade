import sys

# Plainly correct: from every start l, grow the stretch until its OR reaches k, and keep the
# shortest such stretch.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    a = [int(x) for x in data[pos + 2:pos + 2 + n]]
    pos += 2 + n
    best = -1
    for l in range(n):
        acc = 0
        for r in range(l, n):
            acc |= a[r]
            if acc >= k:
                if best == -1 or r - l + 1 < best:
                    best = r - l + 1
                break
    out.append(best)
print("\n".join(map(str, out)))
