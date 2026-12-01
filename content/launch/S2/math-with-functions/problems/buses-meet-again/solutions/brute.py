import sys

# Brute force, the school way: break a and b into primes. The lcm takes every prime
# that appears in either number, with the bigger power.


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
    answer = 1
    for p in set(fa) | set(fb):
        answer *= p ** max(fa.get(p, 0), fb.get(p, 0))
    out.append(str(answer))
print("\n".join(out))
