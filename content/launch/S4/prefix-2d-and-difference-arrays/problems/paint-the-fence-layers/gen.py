# Args: seed n m k mode. Prints one test: "n m k", then m lines "l r" (one painter per line).
# k is clamped to 1..m. Every test fits the 900 KB cap: m = 5 * 10^4 lines of at most 16 bytes is 800 KB.
# Modes:
#   random   - l and r uniform in 1..n (sorted so l <= r)
#   short    - every painter paints at most 8 planks
#   wide     - every painter starts in the first 5% and ends in the last 5%: about n * m plank-coats,
#              which is what makes the "paint every plank" loop too slow
#   same     - every painter paints the same range, so a plank has 0 or m coats
#   chain    - the fence is cut into blocks that touch (one block ends at r, the next starts at r + 1);
#              painters paint the blocks round after round, so the last plank of a block matters
#   endn     - every painter ends at plank n, so d[n + 1] is written every time
#   full     - every painter paints 1..n
#   layered  - random ranges plus a few long ones, so many planks have exactly k and many more than k
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, k = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
k = max(1, min(k, m))


def pair():
    a, b = rng.randint(1, n), rng.randint(1, n)
    return (a, b) if a <= b else (b, a)


ps = []
if mode == "short":
    for _ in range(m):
        l = rng.randint(1, n)
        ps.append((l, min(n, l + rng.randint(0, 7))))
elif mode == "wide":
    edge = max(1, n // 20)
    for _ in range(m):
        ps.append((rng.randint(1, edge), rng.randint(n - edge + 1, n)))
elif mode == "same":
    l, r = pair()
    ps = [(l, r)] * m
elif mode == "chain":
    cuts = sorted(rng.sample(range(1, n), min(n - 1, rng.randint(1, 6)))) if n > 1 else []
    bounds = [0] + cuts + [n]
    blocks = [(bounds[i] + 1, bounds[i + 1]) for i in range(len(bounds) - 1)]
    for j in range(m):
        ps.append(blocks[j % len(blocks)])
elif mode == "endn":
    for _ in range(m):
        ps.append((rng.randint(1, n), n))
elif mode == "full":
    ps = [(1, n)] * m
elif mode == "layered":
    for j in range(m):
        if j % 4 == 0:
            l = rng.randint(1, max(1, n // 4))
            ps.append((l, rng.randint(max(l, 3 * n // 4), n)))
        else:
            ps.append(pair())
else:
    ps = [pair() for _ in range(m)]
out = [f"{n} {m} {k}"]
out += [f"{l} {r}" for l, r in ps]
print("\n".join(out))
