import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def nest(half):
    # Pairs that can only leave from the middle outwards.
    left = arr(half, 1, top)
    return left + [max(1, x - 1) if x > 1 else 2 for x in reversed(left)]


# Args: seed n top [mode]. Modes: onion (one deep nest, everyone can leave), side (many
# short nests one after another), ramp (levels rise by exactly 1 near top), walls (nests
# split by strangers that nobody can pair with).
n, top = A[1], A[2]
mode = A[3] if len(A) > 3 else "random"
if mode == "onion":
    a = nest(n // 2)
elif mode == "side":
    a = []
    while len(a) < n:
        a += nest(min(rng.randint(1, 6), (n - len(a)) // 2 or 1))
elif mode == "ramp":
    a = [top - n + 1 + i for i in range(n)]
elif mode == "walls":
    a = []
    wall = 1000
    while len(a) < n:
        a += nest(rng.randint(2, 15)) + [wall]
        wall += 10
else:
    a = arr(n, 1, top)
a = (a + arr(n, 1, top))[:n]
print(n)
print(*a)
