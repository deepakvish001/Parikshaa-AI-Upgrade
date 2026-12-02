import sys

# Mistake: spf starts as all 0 and the sieve writes only composite numbers. A prime keeps
# spf = 0, so as soon as the number left over is prime, "x % 0" raises ZeroDivisionError.
data = sys.stdin.buffer.read().split()
q = int(data[0])
xs = [int(t) for t in data[1:1 + q]]
m = max(xs)
spf = [0] * (m + 1)
p = 2
while p * p <= m:
    if spf[p] == 0:
        for j in range(p * p, m + 1, p):
            if spf[j] == 0:
                spf[j] = p
    p += 1
out = []
for x in xs:
    if x == 1:
        out.append("1")
        continue
    parts = []
    while x > 1:
        p = spf[x]
        e = 0
        while x % p == 0:
            x //= p
            e += 1
        parts.append(f"{p}^{e}")
    out.append(" ".join(parts))
sys.stdout.write("\n".join(out) + "\n")
