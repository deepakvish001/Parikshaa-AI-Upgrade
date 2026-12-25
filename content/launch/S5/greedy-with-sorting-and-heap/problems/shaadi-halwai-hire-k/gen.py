# Args: seed t n k rent maxa maxc [mode]. Prints one test file with t weddings.
# n = 0 picks a random n in 1..8 per wedding; k = 0 picks a random k in 1..n.
# Arrival days are in 1..maxa, fees in 0..maxc.
# Modes: random (default),
#        late (the cheapest halwais arrive last: hiring the k cheapest fails),
#        key (fees fall as the arrival day grows, so rent * a + c is nearly the same for everyone:
#             sorting by rent * a + c fails),
#        same (many halwais arrive on the same day),
#        dear (every fee near maxc: with a large k the sum of fees is far past 2^31).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, k0, rent, maxa, maxc = map(int, args[:7])
mode = args[7] if len(args) > 7 else "random"
rng = random.Random(seed)

lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 8)
    k = k0 if k0 > 0 else rng.randint(1, n)
    hs = []
    if mode == "late":
        for _ in range(n):
            a = rng.randint(1, maxa)
            c = max(0, min(maxc, maxc - a * maxc // maxa + rng.randint(-maxc // 10, maxc // 10)))
            hs.append((a, c))
    elif mode == "key":
        base = rent * maxa
        for _ in range(n):
            a = rng.randint(1, maxa)
            c = max(0, min(maxc, (base - rent * a) // max(1, rent * maxa // max(1, maxc)) + rng.randint(0, max(1, maxc // 20))))
            hs.append((a, c))
    elif mode == "same":
        days = [rng.randint(1, maxa) for _ in range(3)]
        hs = [(rng.choice(days), rng.randint(0, maxc)) for _ in range(n)]
    elif mode == "dear":
        hs = [(rng.randint(1, maxa), rng.randint(maxc * 9 // 10, maxc)) for _ in range(n)]
    else:
        hs = [(rng.randint(1, maxa), rng.randint(0, maxc)) for _ in range(n)]
    rng.shuffle(hs)
    lines.append(f"{n} {k} {rent}")
    for a, c in hs:
        lines.append(f"{a} {c}")
print("\n".join(lines))
