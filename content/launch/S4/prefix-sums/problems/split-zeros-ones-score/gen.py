# Args: seed n mode pct. Prints one test: n, then a belt of n characters 0 (raw) and 1 (ripe).
# Modes:
#   random  - each mango is ripe with chance pct percent
#   zeros   - every mango raw
#   ones    - every mango ripe
#   sorted  - raw mangoes first, then ripe ones, with pct percent of them flipped
#   reverse - ripe mangoes first, then raw ones, with pct percent of them flipped
#   alt     - 0101... (or 1010... when pct is odd): the best score is reached at many cuts
#   blocks  - runs of equal mangoes with random lengths
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
pct = int(args[3]) if len(args) > 3 else 50
rng = random.Random(seed)


def flip(c):
    return "1" if c == "0" else "0"


if mode == "zeros":
    s = ["0"] * n
elif mode == "ones":
    s = ["1"] * n
elif mode in ("sorted", "reverse"):
    m = rng.randint(1, n - 1)
    first, second = ("0", "1") if mode == "sorted" else ("1", "0")
    s = [first] * m + [second] * (n - m)
    for i in range(n):
        if rng.randrange(100) < pct:
            s[i] = flip(s[i])
elif mode == "alt":
    start = pct % 2
    s = [str((i + start) % 2) for i in range(n)]
elif mode == "blocks":
    s = []
    c = rng.choice("01")
    while len(s) < n:
        s.extend([c] * rng.randint(1, max(1, n // 20)))
        c = flip(c)
    s = s[:n]
else:
    s = ["1" if rng.randrange(100) < pct else "0" for _ in range(n)]
print(f"{n}\n{''.join(s)}")
