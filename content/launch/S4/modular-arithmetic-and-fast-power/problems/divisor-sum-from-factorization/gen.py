# Args: seed m pmode emode. Prints one test: "m", then m lines "p e" with distinct primes p.
# A line with p and e both near 10^18 is about 39 bytes, so m = 10^4 lines is about 390 KB: the stated
# limits fit in one test.
# pmode (the primes):
#   small   - the first m primes (2, 3, 5, ...)
#   mid     - random primes up to 10^9
#   big     - random primes up to 10^18
#   special - M = 1000000007 itself, primes p = 1 + j * M (p mod M = 1), and random big primes
#   mix     - mostly big and mid primes, some small, some special
#   onemod  - every prime is M or 1 + j * M (the ratio p is 1 or 0 mod M on every line)
# emode (the exponents):
#   small   - random in 1..5
#   brute   - random in 1..30 (the brute force adds e + 1 powers)
#   mid     - random in 1..1000
#   big     - random in 1..10^18
#   max     - every e = 10^18
#   period  - e = k * (M - 1) + d with d in -1..1 (catches e reduced mod M - 1 before e + 1 is counted)
#   modm    - e = k * M - 1 with a random large k (e + 1 is 0 mod M, but e is not M - 1)
#   zero    - e = 1000000006 (e + 1 = M, so the count is 0) or 1000000005, mixed with big ones
import random
import sys

args = sys.stdin.readline().split()
seed, m = int(args[0]), int(args[1])
pmode = args[2] if len(args) > 2 else "big"
emode = args[3] if len(args) > 3 else "big"
rng = random.Random(seed)
M = 1000000007
TOP = 10**18
SMALL = (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37)


def is_prime(n):
    if n < 2:
        return False
    for p in SMALL:
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in SMALL:
        x = pow(a, d, n)
        if x in (1, n - 1):
            continue
        for _ in range(s - 1):
            x = x * x % n
            if x == n - 1:
                break
        else:
            return False
    return True


def first_primes(count):
    out, c = [], 2
    while len(out) < count:
        if is_prime(c):
            out.append(c)
        c += 1
    return out


def rand_prime(hi):
    while True:
        c = rng.randint(2, hi)
        if is_prime(c):
            return c


def one_mod_prime():
    while True:
        j = rng.randint(1, (TOP - 1) // M)
        if is_prime(1 + j * M):
            return 1 + j * M


used = set()
primes = []


def add(p):
    if p not in used:
        used.add(p)
        primes.append(p)


if pmode == "onemod":
    add(M)
    while len(primes) < m:
        add(one_mod_prime())
    rng.shuffle(primes)
elif pmode == "small":
    for p in first_primes(m):
        add(p)
else:
    if pmode == "special":
        add(M)
        while len(primes) < min(m, 1 + max(1, m // 3)):
            add(one_mod_prime())
    while len(primes) < m:
        if pmode == "mid":
            add(rand_prime(10**9))
        elif pmode in ("big", "special"):
            add(rand_prime(TOP))
        elif pmode == "mix":
            c = rng.randint(0, 9)
            if c < 4:
                add(rand_prime(TOP))
            elif c < 7:
                add(rand_prime(10**9))
            elif c < 9:
                add(rand_prime(1000))
            else:
                add(rng.choice([M, one_mod_prime()]))
        else:
            raise SystemExit("unknown pmode " + pmode)
    rng.shuffle(primes)


def make_e():
    if emode == "small":
        return rng.randint(1, 5)
    if emode == "brute":
        return rng.randint(1, 30)
    if emode == "mid":
        return rng.randint(1, 1000)
    if emode == "big":
        return rng.randint(1, TOP)
    if emode == "max":
        return TOP
    if emode == "zero":
        return rng.choice([1000000006, 1000000005, rng.randint(1, TOP)])
    if emode == "period":
        return rng.randint(1, TOP // (M - 1) - 1) * (M - 1) + rng.randint(-1, 1)
    if emode == "modm":
        return rng.randint(2, TOP // M) * M - 1
    raise SystemExit("unknown emode " + emode)


lines = [str(len(primes))]
for p in primes:
    lines.append(f"{p} {make_e()}")
sys.stdout.write("\n".join(lines) + "\n")
