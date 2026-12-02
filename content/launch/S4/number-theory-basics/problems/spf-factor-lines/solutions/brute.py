import sys

# Plainly correct: factorize every x on its own by trial division, d = 2, 3, 4, ...
# while d * d <= x; whatever is left above 1 at the end is a prime.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for t in data[1:1 + q]:
    x = int(t)
    if x == 1:
        out.append("1")
        continue
    parts = []
    d = 2
    while d * d <= x:
        if x % d == 0:
            e = 0
            while x % d == 0:
                x //= d
                e += 1
            parts.append(f"{d}^{e}")
        d += 1
    if x > 1:
        parts.append(f"{x}^1")
    out.append(" ".join(parts))
print("\n".join(out))
