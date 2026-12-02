# Args: seed t maxn mode. Prints one test: t, then t values of n (one per line).
# Modes:
#   random  - n uniform in 2..maxn
#   prime   - primes close to maxn (the slowest case for trial division: no factor up to sqrt(n))
#   square  - n = p * p for primes p with p * p <= maxn (breaks "d * d < n")
#   semi    - n = p * q for 2 primes near sqrt(maxn) (the smallest factor is large)
#   even    - even n uniform in 2..maxn
#   odd     - odd composite n with a small odd factor (breaks "even or 1")
#   big     - n uniform in maxn - 10^4 .. maxn
import random
import sys

args = sys.stdin.readline().split()
seed, t, maxn = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

LIM = 31623
mark = bytearray([1]) * (LIM + 1)
mark[0] = mark[1] = 0
for i in range(2, 178):
    if mark[i]:
        mark[i * i::i] = bytearray(len(range(i * i, LIM + 1, i)))
PR = [i for i in range(2, LIM + 1) if mark[i]]


def is_prime(x):
    if x < 2:
        return False
    for q in PR:
        if q * q > x:
            return True
        if x % q == 0:
            return x == q
    return True


def prime_below(x):
    x = max(2, x)
    while x > 2 and not is_prime(x):
        x -= 1
    return x


vals = []
for _ in range(t):
    if mode == "prime":
        vals.append(prime_below(rng.randint(max(2, maxn - 2000), maxn)))
    elif mode == "square":
        top = int(maxn ** 0.5)
        p = prime_below(rng.randint(2, max(2, top)))
        vals.append(p * p)
    elif mode == "semi":
        r = int(maxn ** 0.5)
        p = prime_below(rng.randint(max(2, r // 2), max(2, r)))
        q = prime_below(max(2, min(maxn // p, rng.randint(p, max(p, maxn // p)))))
        vals.append(p * q if p * q <= maxn else p)
    elif mode == "even":
        vals.append(2 * rng.randint(1, maxn // 2))
    elif mode == "odd":
        f = rng.choice([3, 5, 7, 11, 13])
        m = rng.randint(1, max(1, maxn // f))
        v = f * (2 * (m // 2) + 1)
        vals.append(v if 2 <= v <= maxn else f)
    elif mode == "big":
        vals.append(rng.randint(max(2, maxn - 10000), maxn))
    else:
        vals.append(rng.randint(2, maxn))
print(t)
print("\n".join(map(str, vals)))
