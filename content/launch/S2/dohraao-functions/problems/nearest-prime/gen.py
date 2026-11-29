# Args: seed t lo hi [mode]. Prints one test.
# Modes: random (default), prime (every n is a prime in [lo, hi]),
#        tie (n is the middle of two primes in a row, so both are equally close),
#        after (n is one more than a prime, so the closer prime is below n).
import random
import sys


def is_prime(n):
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    i = 3
    while i * i <= n:
        if n % i == 0:
            return False
        i += 2
    return True


def prime_at_most(x):
    p = x
    while p >= 2 and not is_prime(p):
        p -= 1
    return p


args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    x = rng.randint(lo, hi)
    if mode == "prime":
        p = prime_at_most(x)
        x = p if p >= lo else x
    elif mode == "tie":
        p = prime_at_most(x)
        if p < 3:
            p = 3
        q = p + 2
        while not is_prime(q):
            q += 2
        x = (p + q) // 2
    elif mode == "after":
        p = prime_at_most(x)
        if p < 3:
            p = 3
        x = p + 1
    x = min(max(x, lo), hi)
    lines.append(str(x))
print("\n".join(lines))
