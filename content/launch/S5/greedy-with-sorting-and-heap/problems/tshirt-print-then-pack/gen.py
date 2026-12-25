# Args: seed t n maxv [mode]. Prints one test file with t fests.
# n = 0 picks a random n in 1..7 per fest. Print and pack times are in 1..maxv.
# Modes: random (default),
#        mixed (half the orders print fast and pack slowly, half the other way: shortest-print-first fails),
#        ratio (pairs like (x, 2x) and (2x, 4x): sorting by print - pack fails),
#        equal (many orders with print = pack),
#        backhalf (every order prints slower than it packs: the order by longest pack decides,
#                  so sorting that group the wrong way fails),
#        longpack (short and long orders that all pack slower than they print: sorting by
#                  longest pack first fails).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, maxv = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 7)
    os_ = []
    if mode == "mixed":
        for _ in range(n):
            x, y = rng.randint(1, max(1, maxv // 4)), rng.randint(maxv // 2, maxv)
            os_.append((x, y) if rng.random() < 0.5 else (y, x))
    elif mode == "ratio":
        for _ in range(n):
            x = rng.randint(1, max(1, maxv // 4))
            k = rng.randint(2, 4)
            os_.append((x, min(maxv, k * x)) if rng.random() < 0.7 else (min(maxv, k * x), x))
    elif mode == "equal":
        for _ in range(n):
            x = rng.randint(1, maxv)
            os_.append((x, x) if rng.random() < 0.6 else (x, rng.randint(1, maxv)))
    elif mode == "backhalf":
        for _ in range(n):
            y = rng.randint(1, max(1, maxv // 2))
            os_.append((rng.randint(y + 1, maxv), y))
    elif mode == "longpack":
        for _ in range(n):
            if rng.random() < 0.5:
                x = rng.randint(1, max(1, maxv // 100))
                os_.append((x, rng.randint(max(x + 1, maxv // 4), max(x + 1, maxv // 2))))
            else:
                x = rng.randint(max(1, maxv // 2), max(1, maxv * 3 // 5))
                os_.append((x, rng.randint(max(x + 1, maxv * 4 // 5), maxv)))
    else:
        os_ = [(rng.randint(1, maxv), rng.randint(1, maxv)) for _ in range(n)]
    rng.shuffle(os_)
    lines.append(str(n))
    for a, b in os_:
        lines.append(f"{a} {b}")
print("\n".join(lines))
