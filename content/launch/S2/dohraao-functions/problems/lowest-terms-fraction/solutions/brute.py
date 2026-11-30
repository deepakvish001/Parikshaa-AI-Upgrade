import sys

# Brute force, the school way: break the smaller side into prime factors by trial
# division, and cancel each factor that divides both sides. Zero is a special case.


def lowest(p, q):
    if p == 0:
        return "0/1"
    m = min(p, q)
    factors = []
    d = 2
    while d * d <= m:
        while m % d == 0:
            factors.append(d)
            m //= d
        d += 1
    if m > 1:
        factors.append(m)
    for f in factors:
        if p % f == 0 and q % f == 0:
            p //= f
            q //= f
    return f"{p}/{q}"


data = sys.stdin.read().split()
t = int(data[0])
out = [lowest(int(data[1 + 2 * k]), int(data[2 + 2 * k])) for k in range(t)]
print("\n".join(out))
