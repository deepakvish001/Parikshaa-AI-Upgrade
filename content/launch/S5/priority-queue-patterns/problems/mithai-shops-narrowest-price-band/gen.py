# Args: seed t k m maxp [mode]. Prints one test file with t festivals.
# k = 0 picks a random k in 1..4 shops per festival; m = 0 picks a random m in 1..5 prices per shop.
# Prices are in 0..maxp, sorted inside each shop.
# Modes: random (default),
#        dup (prices from a tiny set: many repeats inside a shop and across shops),
#        steps (every shop is an arithmetic run with the same gap and its own offset: many bands tie),
#        far (one shop sits far above the others, so the band must stretch to it),
#        short (one shop has a single price: the merge stops as soon as it is passed),
#        many (every shop gets exactly m prices: with k large this is the anti test for per-shop scans),
#        late (the only width-0 band is the very last price of every shop),
#        zeros (every shop sells the same set of common prices: many width-0 bands, each counted once),
#        lopsided (one shop has m prices and all the others just one or two).
import random
import sys

args = sys.stdin.readline().split()
seed, t, k0, m0, maxp = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def shop(m):
    if mode == "dup":
        vals = [rng.randint(0, maxp) for _ in range(3)]
        return sorted(rng.choice(vals) for _ in range(m))
    if mode == "steps":
        gap = max(1, maxp // (4 * m + 4))
        off = rng.randint(0, gap)
        return [min(maxp, off + i * gap) for i in range(m)]
    if mode == "late":
        return sorted(2 * rng.randint(0, maxp // 4) for _ in range(m - 1)) + [maxp]
    if mode == "zeros":
        own = [rng.randint(0, maxp) for _ in range(m - len(common))]
        return sorted(common + own)
    return sorted(rng.randint(0, maxp) for _ in range(m))


lines = [str(t)]
for _ in range(t):
    k = k0 if k0 > 0 else rng.randint(1, 4)
    shops = []
    common = []
    if mode == "zeros":
        common = rng.sample(range(maxp + 1), max(1, (m0 or 2) // 2))
    for j in range(k):
        m = m0 if m0 > 0 else max(len(common), rng.randint(1, 5))
        if mode == "lopsided" and j > 0:
            m = rng.randint(1, 2)
        s = shop(m)
        if mode == "far" and j == 0:
            s = sorted(rng.randint(maxp * 9 // 10, maxp) for _ in range(m))
        if mode == "short" and j == k - 1:
            s = [rng.randint(0, maxp)]
        shops.append(s)
    rng.shuffle(shops)
    lines.append(str(k))
    for s in shops:
        lines.append(" ".join(map(str, [len(s)] + s)))
print("\n".join(lines))
