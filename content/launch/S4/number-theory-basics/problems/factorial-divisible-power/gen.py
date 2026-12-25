# Args: seed q mode. Prints one test: q, then q lines "n m".
# mode (how each question is chosen):
#   small    - n in 1..2000, m in 2..1000 (fine for the brute force, which builds n!)
#   smallbig - n in 1..2000, m in 2..10^12 (m often has a prime factor above n: answer 0)
#   heavy2   - n in 1..2000, m = 2^a * (a small odd number): the smallest prime decides
#   rand     - n in 1..10^18, m in 2..10^12
#   prime    - n in 10^17..10^18, m a prime in 10^11..10^12 (trial division must reach 10^6)
#   semi     - n in 10^17..10^18, m = p * r with primes p, r near 10^6 (the slowest to factorize)
#   power    - n in 1..10^18, m = p^e with a small prime p (the answer is divided by e)
#   wrap     - n in 10^18 - 1000..10^18, m a prime in 999000..10^6: p^4 passes 2^63
#   two      - n in 10^18 - 1000..10^18, m = 2 (the largest answers)
#   mixed    - a mix of all the large modes
#   heavybig - n in 10^17..10^18, m = 2^a * q with a >= q: the small prime 2 decides
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
rng = random.Random(seed)
N, M = 10**18, 10**12


def is_prime(x):
    if x < 2:
        return False
    for p in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        if x % p == 0:
            return x == p
    d, s = x - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        y = pow(a, d, x)
        if y in (1, x - 1):
            continue
        for _ in range(s - 1):
            y = y * y % x
            if y == x - 1:
                break
        else:
            return False
    return True


def prime_in(lo, hi):
    while True:
        x = rng.randint(lo, hi)
        if is_prime(x):
            return x


def one(md):
    if md == "small":
        return rng.randint(1, 2000), rng.randint(2, 1000)
    if md == "smallbig":
        return rng.randint(1, 2000), rng.randint(2, M)
    if md == "heavy2":
        odd = rng.choice([1, 3, 5, 7, 9, 15, 21, 45])
        a = rng.randint(1, 30)
        return rng.randint(2, 2000), (2 ** a) * odd
    if md == "rand":
        return rng.randint(1, N), rng.randint(2, M)
    if md == "prime":
        return rng.randint(N // 10, N), prime_in(10**11, M)
    if md == "semi":
        return rng.randint(N // 10, N), prime_in(900000, 10**6) * prime_in(900000, 10**6)
    if md == "power":
        p = rng.choice([2, 3, 5, 7, 11, 13, 97, 997])
        e = 1
        while p ** (e + 1) <= M and rng.random() < 0.8:
            e += 1
        return rng.randint(1, N), p ** e
    if md == "wrap":
        return N - rng.randint(0, 1000), prime_in(999000, 10**6)
    if md == "two":
        return N - rng.randint(0, 1000), 2
    if md == "mixed":
        return one(rng.choice(["rand", "prime", "semi", "power", "wrap"]))
    if md == "heavybig":
        q2 = rng.choice([3, 5, 7, 11, 13])
        a = rng.randint(q2, 30)
        return rng.randint(N // 10, N), (2 ** a) * q2
    raise SystemExit("unknown mode " + md)


lines = [str(q)]
for _ in range(q):
    n, m = one(mode)
    lines.append(f"{n} {m}")
sys.stdout.write("\n".join(lines) + "\n")
