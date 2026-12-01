# Args: seed total mode. Prints one input: t, then t shops ("n d", then n heights).
# total is the sum of n over all shops (for 1-shop modes: the single n). Heights up to 2*10^9 take
# 11 bytes each, so tests with such heights use total <= 85000 to stay under 1 MiB.
# Modes:
#   small  - up to 5 tiny shops, n from 1 to 9, heights 1..20, d 0..6 (the brute checks these)
#   chain  - heights in small steps of at most d: comparing with the previous jar merges too much
#   big    - heights near 2*10^9 and d up to 2*10^9: start + d passes the int range
#   flat   - 1 shop of n = total with heights 1..99 (the largest n that fits in 1 MiB)
#   dup    - many equal heights, d = 0 or tiny
#   many   - up to 10^4 short shops
#   random - random sizes, heights and d
import random
import sys

args = sys.stdin.readline().split()
seed, total = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
TOP = 2 * 10**9


def split(total, lo, hi):
    sizes = []
    while total > 0:
        s = min(total, rng.randint(lo, hi))
        sizes.append(s)
        total -= s
    return sizes


shops = []
if mode == "small":
    for _ in range(rng.randint(1, 5)):
        n = rng.randint(1, 9)
        shops.append((rng.randint(0, 6), [rng.randint(1, 20) for _ in range(n)]))
elif mode == "chain":
    for n in split(total, 1, 50000):
        d = rng.randint(1, 10**6)
        h, a = rng.randint(1, 10**6), []
        for _ in range(n):
            a.append(h)
            h = min(TOP, h + rng.randint(d // 3, d))
        rng.shuffle(a)
        shops.append((d, a))
elif mode == "flat":
    shops.append((rng.randint(0, 20), [rng.randint(1, 99) for _ in range(total)]))
elif mode == "big":
    for n in split(total, 1, 50000):
        d = rng.randint(TOP // 2, TOP)
        lo = rng.randint(1, TOP // 2)
        shops.append((d, [rng.randint(lo, TOP) for _ in range(n)]))
elif mode == "dup":
    for n in split(total, 1, 2000)[:10**4]:
        vals = [rng.randint(1, TOP) for _ in range(rng.randint(1, 30))]
        shops.append((rng.choice([0, 0, 1]), [rng.choice(vals) for _ in range(n)]))
else:
    sizes = split(total, 1, 20) if mode == "many" else split(total, 1, 60000)
    for n in sizes[:10**4]:
        top = rng.choice([100, 10**6, TOP])
        shops.append((rng.randint(0, top // rng.choice([1, 10, 1000])), [rng.randint(1, top) for _ in range(n)]))
lines = [str(len(shops))]
for d, a in shops:
    lines.append(f"{len(a)} {d}")
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
