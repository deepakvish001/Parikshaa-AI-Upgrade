# Args: seed t lo hi [mode]. Prints one test.
# Modes: random (default, uniform in [lo, hi]),
#        square (n = p * p or p * p - 1 for a prime p, where the answer changes).
import random
import sys


def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True


args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    x = rng.randint(lo, hi)
    if mode == "square":
        p = max(2, int(x ** 0.5))
        while not is_prime(p):
            p -= 1
            if p < 2:
                p = 2
                break
        x = p * p - rng.randint(0, 1)
        x = max(lo, min(hi, x))
    lines.append(str(x))
print("\n".join(lines))
