import sys

# Brute force, the school way: break a and b into primes. The gcd takes each common prime
# with the smaller power. Then count = (a // side) * (b // side).


def factors(n):
    f = {}
    p = 2
    while p * p <= n:
        while n % p == 0:
            f[p] = f.get(p, 0) + 1
            n //= p
        p += 1
    if n > 1:
        f[n] = f.get(n, 0) + 1
    return f


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    fa, fb = factors(a), factors(b)
    side = 1
    for p in fa:
        if p in fb:
            side *= p ** min(fa[p], fb[p])
    out.append(f"{side} {(a // side) * (b // side)}")
print("\n".join(out))
