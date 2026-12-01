# Args: seed t mode. Prints one test: t, then for each shipment a line with n and n lines
# "c a" (colour, number of socks).
# Modes:
#   small   - n from 1 to 8, colours 1..4, 1 to 6 socks per bundle (the brute checks it)
#   mix     - about 60000 bundles in all, colours 1..100, counts up to 10^9
#   few     - colours 1..3 only, counts near 10^9: every colour total passes 2^31
#   one     - every shipment has n = 1
#   oddall  - 100 colours, every colour total odd, counts near 10^9
#   maxn    - 2 * 10^5 bundles in 1 shipment, colours 1..9, counts 1..9 (fits in 1 MiB)
#   reuse   - every shipment uses the same few colours, small counts (a missing reset shows)
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
LIM = 10 ** 9

shipments = []
if mode == "small":
    for _ in range(t):
        n = rng.randint(1, 8)
        shipments.append([(rng.randint(1, 4), rng.randint(1, 6)) for _ in range(n)])
elif mode == "maxn":
    shipments.append([(rng.randint(1, 9), rng.randint(1, 9)) for _ in range(200000)])
elif mode == "one":
    for _ in range(t):
        shipments.append([(rng.randint(1, 100), rng.randint(1, LIM))])
elif mode == "reuse":
    for _ in range(t):
        n = rng.randint(1, 6)
        shipments.append([(rng.randint(1, 2), rng.randint(1, 5)) for _ in range(n)])
elif mode == "oddall":
    each = max(100, 60000 // t)
    for _ in range(t):
        # 1 odd bundle for each of the 100 colours, every other bundle even: all totals odd
        b = [(c, rng.randint(LIM // 2 - 1000, LIM // 2) * 2 - 1) for c in range(1, 101)]
        while len(b) < each:
            b.append((rng.randint(1, 100), 2 * rng.randint(LIM // 2 - 1000, LIM // 2)))
        rng.shuffle(b)
        shipments.append(b)
else:
    each = max(1, 60000 // t)
    for _ in range(t):
        n = rng.randint(1, each) if mode == "mix" else each
        top = 3 if mode == "few" else 100
        lo = LIM - 10 ** 6 if mode == "few" else 1
        shipments.append([(rng.randint(1, top), rng.randint(lo, LIM)) for _ in range(n)])
lines = [str(t)]
for b in shipments:
    lines.append(str(len(b)))
    lines.extend(f"{c} {a}" for c, a in b)
print("\n".join(lines))
