# Args: seed [mode]. Prints n, then n lines "a b": at each stop a people get off (never more
# than are on board), then b people get on. The bus starts empty.
# Modes: small (default: n 1..10, b 0..20), big (n 2..10, b up to 10^9: the load passes 2^31 - 1),
# allout (n 1..10: everyone gets off at every stop), maxn (n = 100000, short numbers),
# grow (n = 75000, almost nobody gets off, b near 10^9: the load reaches about 7 * 10^13),
# large (n 50000..60000, b up to 10^9, a up to 999). Inputs stay under 1 MiB.
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "small"
rng = random.Random(seed)
if mode == "big":
    n = rng.randint(2, 10)
elif mode == "maxn":
    n = 100000
elif mode == "grow":
    n = 75000
elif mode == "large":
    n = rng.randint(50000, 60000)
else:
    n = rng.randint(1, 10)
rows = []
cur = 0
for _ in range(n):
    if mode == "allout":
        a = cur
        b = rng.randint(0, 20)
    elif mode == "big":
        a = rng.randint(0, cur)
        b = rng.randint(5 * 10 ** 8, 10 ** 9)
    elif mode == "maxn":
        a = rng.randint(0, min(cur, 9999))
        b = rng.randint(0, 9999)
    elif mode == "grow":
        a = 0 if rng.random() < 0.95 else rng.randint(0, min(cur, 99))
        b = rng.randint(10 ** 9 - 9, 10 ** 9)
    elif mode == "large":
        a = rng.randint(0, min(cur, 999))
        b = rng.randint(0, 10 ** 9)
    else:
        a = rng.randint(0, cur)
        b = rng.randint(0, 20)
    cur = cur - a + b
    rows.append(f"{a} {b}")
print(n)
print("\n".join(rows))
