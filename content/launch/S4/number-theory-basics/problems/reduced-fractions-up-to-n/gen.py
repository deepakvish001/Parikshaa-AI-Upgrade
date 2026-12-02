# Args: seed q maxn mode. Prints one test: "q", then q values n, 1 per line.
# Modes:
#   random - n uniform in 1..maxn
#   top    - n in maxn - 50..maxn (large answers; above 2^31 once n passes about 84000)
#   primes - n is a prime or 1 more than a prime, so consecutive answers differ by n - 1
#   same   - the same n every time
#   mixed  - half random, half top, shuffled
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxn = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def is_prime(x):
    if x < 2:
        return False
    i = 2
    while i * i <= x:
        if x % i == 0:
            return False
        i += 1
    return True


def top():
    return rng.randint(max(1, maxn - 50), maxn)


if mode == "top":
    ns = [top() for _ in range(q)]
elif mode == "primes":
    ns = []
    for _ in range(q):
        v = rng.randint(2, maxn)
        while v > 2 and not is_prime(v):
            v -= 1
        if rng.random() < 0.5 and v + 1 <= maxn:
            v += 1
        ns.append(v)
elif mode == "same":
    v = rng.randint(1, maxn)
    ns = [v] * q
elif mode == "mixed":
    ns = [rng.randint(1, maxn) if i % 2 else top() for i in range(q)]
    rng.shuffle(ns)
else:
    ns = [rng.randint(1, maxn) for _ in range(q)]
print(q)
print("\n".join(map(str, ns)))
