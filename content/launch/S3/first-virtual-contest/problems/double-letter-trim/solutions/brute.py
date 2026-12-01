import sys

# Plainly correct: try every non-empty set of flowers to keep (2^n sets), keep the order,
# and test the circle directly: 1 flower is fine, otherwise every flower must differ from
# the next one, and the last from the first. Answer = n - the largest good set. Tiny tests only.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    s = data[pos + 1]
    pos += 2
    best = 0
    for mask in range(1, 1 << n):
        kept = [s[i] for i in range(n) if mask >> i & 1]
        m = len(kept)
        if m <= best:
            continue
        if m == 1 or all(kept[i] != kept[(i + 1) % m] for i in range(m)):
            best = m
    out.append(str(n - best))
print("\n".join(out))
