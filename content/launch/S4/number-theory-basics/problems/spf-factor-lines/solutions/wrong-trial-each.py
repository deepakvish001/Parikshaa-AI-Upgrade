import sys

# Mistake (too slow): no sieve. Each x is factorized by trial division with d = 2, 3, 4, ...
# while d * d <= x. Correct, but a prime near 10^6 costs about 1000 divisions, and 9 * 10^4
# such numbers make about 9 * 10^7 Python loop steps.
data = sys.stdin.buffer.read().split()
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
sys.stdout.write("\n".join(out) + "\n")
