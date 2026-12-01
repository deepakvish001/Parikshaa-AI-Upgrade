import sys

# Brute force, the school way: break both numbers into prime factors by trial division.
# The gcd takes each prime with its smaller power, the lcm with its bigger power.


def factor(n):
    powers = {}
    d = 2
    while d * d <= n:
        while n % d == 0:
            powers[d] = powers.get(d, 0) + 1
            n //= d
        d += 1
    if n > 1:
        powers[n] = powers.get(n, 0) + 1
    return powers


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    fa, fb = factor(int(data[1 + 2 * k])), factor(int(data[2 + 2 * k]))
    g, l = 1, 1
    for p in set(fa) | set(fb):
        g *= p ** min(fa.get(p, 0), fb.get(p, 0))
        l *= p ** max(fa.get(p, 0), fb.get(p, 0))
    out.append(f"{g} {l}")
print("\n".join(out))
