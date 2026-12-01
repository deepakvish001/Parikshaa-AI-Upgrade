import sys

# Plainly correct: trial division by every integer d = 2, 3, 4, ... while d * d <= x.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for t in data[1:1 + q]:
    x = int(t)
    parts, total = [], 1
    d = 2
    while d * d <= x:
        e = 0
        while x % d == 0:
            x //= d
            e += 1
        if e:
            parts.append(f"{d}^{e}")
            total *= e + 1
        d += 1
    if x > 1:
        parts.append(f"{x}^1")
        total *= 2
    out.append(" ".join([str(total)] + parts))
print("\n".join(out))
