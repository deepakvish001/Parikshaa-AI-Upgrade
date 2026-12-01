# Args: seed t lo hi [mode]. Prints one test.
# Modes: random (default), prime (every n is a prime in [lo, hi]),
#        after (every n is one more than a prime, so the search must walk a gap).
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
    if mode in ("prime", "after"):
        p = x
        while p >= 2 and not is_prime(p):
            p -= 1
        if p < 2 or p < lo:
            p = x
            while not is_prime(p):
                p += 1
        x = p if mode == "prime" else p + 1
        x = min(x, hi)
    lines.append(str(x))
print("\n".join(lines))
