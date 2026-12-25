# Args: seed n maxv mode. Prints one test: "x y" and a strip of n dots over R, G, Y, B.
# Modes:
#   random  any dots, mostly R and G
#   rg      only R and G
#   blocks  R and G in blocks cut by other colours (pairs never cross a Y or a B)
#   nested  RRR...GGG...RRR shapes (one order of removals wins clearly)
#   ygr     x < y, so GR pairs must go first
#   equal   x == y
#   deep    one long R...RG...G (or G...GR...R) nest: pairs inside pairs, half the strip deep
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
x, y = rng.randint(1, maxv), rng.randint(1, maxv)
if mode == "ygr" and x >= y:
    x, y = min(x, y), max(x, y) + (1 if x == y else 0)
if mode == "equal":
    y = x
if mode in ("rg", "ygr", "equal"):
    s = "".join(rng.choice("RG") for _ in range(n))
elif mode == "blocks":
    s = "".join(rng.choice("RG") if rng.random() < 0.85 else rng.choice("YB") for _ in range(n))
elif mode == "deep":
    a, b = rng.sample("RG", 2)
    s = a * (n // 2) + b * (n - n // 2)
elif mode == "nested":
    parts = []
    while sum(map(len, parts)) < n:
        k = rng.randint(1, max(1, n // 10))
        parts.append(rng.choice("RG") * k)
    s = "".join(parts)[:n]
else:
    s = "".join(rng.choice("RRGGY") for _ in range(n))
print(x, min(y, 10**9))
print(s)
