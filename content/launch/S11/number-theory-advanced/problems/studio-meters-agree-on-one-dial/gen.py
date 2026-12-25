import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, n, kind = A[1], A[2], A[3]


def prime(x):
    if x < 2:
        return False
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d += 1
    return True


p = size
while not prime(p):
    p -= 1
divisors = []
d = 1
while d * d <= p - 1:
    if (p - 1) % d == 0:
        divisors += [d, (p - 1) // d]
    d += 1
divisors = sorted(set(divisors))
x = rng.randint(1, p - 1)
g = rng.choice(divisors)
if kind == "one":
    g, x = 1, p - 1 - rng.randint(0, min(p - 2, 1000))
elif kind == "two":
    g = divisors[1] if len(divisors) > 1 else 1
    x = p - 1 - rng.randint(0, min(p - 2, 1000))
elif kind == "half":
    g = divisors[-2] if len(divisors) > 1 else 1
elif kind == "all":
    g, x = p - 1, rng.choice([1, p - 1])
elif kind == "mid":
    g = min(divisors, key=lambda v: abs(v * v - p))
elif kind == "below":
    g = max(v for v in divisors if v * v < p or v == 1)
elif kind == "top":
    x = p - 1
meters = []
for i in range(n):
    u = rng.randint(1, max(1, 10**9 // g))
    k = min(g * u, 10**9)
    meters.append([k, pow(x, k, p)])
meters[rng.randrange(n)] = [g, pow(x, g, p)]
if kind == "bad" or kind == "lastbad":
    at = n - 1 if kind == "lastbad" else rng.randrange(n)
    meters[at][1] = meters[at][1] % (p - 1) + 1
elif kind == "noise":
    for m in meters:
        m[1] = rng.randint(1, p - 1)
elif kind == "free":
    meters = [[rng.randint(1, 12), pow(x, 1, p)] for _ in range(n)]
    meters = [[k, pow(x, k, p)] for k, _ in meters]
print(p, n)
for k, v in meters:
    print(k, v)
