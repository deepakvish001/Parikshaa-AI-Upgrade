# Args: seed n maxv mode. Prints one test: "n", then the n blink periods a[1..n].
# Size note: the statement allows n up to 10^5 and a[i] up to 10^9, but 10^5 values of 11 bytes
# would pass the 900 KB test cap. So the tests with n = 10^5 use maxv <= 10^6 (at most 8 bytes per
# value), and the tests with values up to 10^9 use n up to 7 * 10^4.
# Modes:
#   random   - every period uniform in 1..maxv (the lcm usually passes 10^18 quickly: BIG)
#   divisors - pick a target L <= 10^18 made of prime powers <= maxv, then every period is a random
#              divisor of L (each full prime power appears at least once), so the lcm is exactly L.
#              Once the running lcm is large, cur * a[i] passes 2^63 although the lcm still fits.
#   bigend   - like divisors, but the last period is a prime that does not divide L, large enough
#              that the lcm passes 10^18 only at the very end
#   ones     - every period is 1
#   primes   - distinct small primes in random order (the lcm is their product; BIG once it passes)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
LIMIT = 10**18


def small_primes(m):
    s = bytearray([1]) * (m + 1)
    s[0] = s[1] = 0
    for i in range(2, int(m ** 0.5) + 1):
        if s[i]:
            s[i * i::i] = bytes(len(range(i * i, m + 1, i)))
    return [i for i in range(m + 1) if s[i]]


PR = small_primes(2000)


def is_prime(x):
    if x < 2:
        return False
    i = 2
    while i * i <= x:
        if x % i == 0:
            return False
        i += 1
    return True


def target():
    # a list of (p, e) with p^e <= maxv and the product <= 10^18
    parts, L, used = [], 1, set()
    pool = PR[:40] + [p for p in PR if p > 100]
    for _ in range(200):
        p = rng.choice(pool) if rng.random() < 0.85 else rng.choice(PR)
        if p in used or p > maxv:
            continue
        e, pe = 1, p
        top = rng.randint(1, 30)
        while e < top and pe * p <= maxv:
            pe *= p
            e += 1
        if L * pe > LIMIT:
            continue
        used.add(p)
        parts.append((p, e, pe))
        L *= pe
    return parts, L


def divisor(parts):
    v = 1
    for p, e, pe in rng.sample(parts, len(parts)):
        k = rng.randint(0, e)
        while k > 0 and v * p ** k > maxv:
            k -= 1
        v *= p ** k
    return v


if mode == "ones":
    a = [1] * n
elif mode == "primes":
    ps = [p for p in PR if p <= maxv][:n]
    rng.shuffle(ps)
    a = [ps[i % len(ps)] for i in range(n)]
elif mode in ("divisors", "bigend"):
    parts, L = target()
    a = [divisor(parts) for _ in range(n)]
    pos = rng.sample(range(n), min(n, len(parts)))
    for (p, e, pe), i in zip(parts, pos):
        a[i] = pe
    if mode == "bigend":
        # a prime q that does not divide L, with L * q > 10^18
        lo = LIMIT // L + 1
        q = max(lo, 2)
        while q in {p for p, _, _ in parts} or not is_prime(q):
            q += 1
        if q > maxv:
            q = 999999937 if maxv >= 999999937 else max(p for p in PR if p <= maxv)
        a[-1] = q
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
