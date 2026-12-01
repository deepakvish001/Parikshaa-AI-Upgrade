# Args: seed t n k maxp frac [mode]. Prints one test file with t shopping trips.
# n = 0 picks a random n in 1..7 per trip; k = -1 picks a random k in 0..n (k is cut to n).
# Full prices are in 1..maxp and card prices in 1..full. The budget is frac percent of the sum
# of the full prices (frac = -1: a random percent from 0 to 100).
# Modes: random (default),
#        cheapfull (some props are cheap anyway, card price = full price, others save a lot:
#                   giving the cards to the cheapest card prices wastes them),
#        bigsave (a few props save a lot but stay expensive, many save a little and become cheap:
#                 giving the cards to the biggest savings wastes them),
#        takeback (props that save a little come first in card price, props that need a card come later:
#                  a card must be taken back),
#        equal (card price = full price everywhere: the cards are useless),
#        big (prices near maxp: the money passes 2^31).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, k0, maxp, frac = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)

lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 7)
    k = min(n, k0 if k0 >= 0 else rng.randint(0, n))
    props = []
    for _ in range(n):
        if mode == "cheapfull":
            if rng.random() < 0.5:
                f = rng.randint(1, max(1, maxp // 10))
                props.append((f, f))
            else:
                f = rng.randint(maxp // 2, maxp)
                props.append((f, rng.randint(max(1, maxp // 20), max(1, maxp // 8))))
        elif mode == "bigsave":
            if rng.random() < 0.3:
                f = rng.randint(maxp * 9 // 10, maxp)
                props.append((f, rng.randint(max(1, f // 2), max(1, f * 2 // 3))))
            else:
                f = rng.randint(max(2, maxp // 10), max(2, maxp // 5))
                props.append((f, rng.randint(1, max(1, f // 4))))
        elif mode == "takeback":
            if rng.random() < 0.5:
                f = rng.randint(max(2, maxp // 4), max(2, maxp // 3))
                props.append((f, max(1, f - rng.randint(1, max(1, f // 10)))))
            else:
                f = rng.randint(max(2, maxp // 2), maxp)
                props.append((f, rng.randint(max(1, maxp // 4), max(1, maxp // 3))))
        elif mode == "equal":
            f = rng.randint(1, maxp)
            props.append((f, f))
        elif mode == "big":
            f = rng.randint(maxp * 9 // 10, maxp)
            props.append((f, rng.randint(max(1, f // 2), f)))
        else:
            f = rng.randint(1, maxp)
            props.append((f, rng.randint(1, f)))
    props = [(max(1, f), min(max(1, c), max(1, f))) for f, c in props]
    total = sum(f for f, c in props)
    pct = frac if frac >= 0 else rng.randint(0, 100)
    budget = total * pct // 100
    rng.shuffle(props)
    lines.append(f"{n} {k} {budget}")
    for f, c in props:
        lines.append(f"{f} {c}")
print("\n".join(lines))
