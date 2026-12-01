# Args: seed q mode. Prints one test: q lines "add x", "sell x", "count x" or
# "smallest-above x", x in 1..10^6. At least 1 line prints something.
# Modes:
#   random - a mix over prices anywhere in 1..10^6
#   dup    - only 5 different prices, many copies of each (erase(x) and TreeSet lose copies)
#   small  - prices 1..12, so every kind of line hits often (the brute checks these)
#   sellout - many sells, so prices run out and keys must leave
#   pile   - half adds of 1 price, then counts of that price (count by walking copies is slow)
#   big    - prices near 10^6, and smallest-above often finds NONE
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10**6
if mode == "dup":
    kinds = rng.sample(range(1, M + 1), 5)
    price = lambda: rng.choice(kinds)
elif mode in ("small", "sellout"):
    price = lambda: rng.randint(1, 12)
elif mode == "big":
    price = lambda: rng.randint(M - 30, M)
else:
    price = lambda: rng.randint(1, M)
weights = {"random": (4, 2, 2, 2), "dup": (4, 3, 2, 2), "small": (4, 3, 2, 2),
           "sellout": (3, 5, 2, 2), "big": (3, 2, 2, 3)}.get(mode, (1, 1, 1, 1))
desk = []
ops = []
prints = 0
p = rng.randint(1, M)
for k in range(q):
    if mode == "pile":
        if k < q // 2:
            ops.append(f"add {p}")
        elif k % 100 == 0:
            ops.append(f"smallest-above {rng.randint(1, M)}")
            prints += 1
        else:
            ops.append(f"count {p}")
            prints += 1
        continue
    kind = rng.choices(["add", "sell", "count", "smallest-above"], weights)[0]
    if k == q - 1 and prints == 0:
        kind = "count"
    if kind == "add":
        x = price()
        desk.append(x)
    else:
        prints += 1
        if desk and rng.random() < 0.7:
            x = rng.choice(desk)
            if kind == "smallest-above" and rng.random() < 0.5:
                x = max(1, x - rng.randint(0, 3))
        else:
            x = price()
        if kind == "sell" and x in desk:
            desk.remove(x)
    ops.append(f"{kind} {x}")
print(q)
print("\n".join(ops))
