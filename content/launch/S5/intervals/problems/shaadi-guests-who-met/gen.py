# Args: seed n maxt mode. Prints one test: n guests, each with 0 <= a < b <= maxt.
# Modes:
#   random  any stay
#   short   short stays (few meetings)
#   chain   back-to-back stays that only touch (a guest leaves the minute the next arrives)
#   crowd   almost everyone is in the hall around the middle minute (huge pair count)
#   same    every guest has the same stay (every pair meets)
#   nested  stays inside each other
#   tie     two equal crowds that never meet each other; the LATER one in time is first in the register
#           (every guest ties for the most, so guest 1 must win)
#   span    one guest stays all the time, in the middle of the register; the others are short and far apart
#           (the long stay meets many guests that are not next to it in sorted order)
#   mix     random, with some copies of earlier stays and some stays that touch earlier ones
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxt = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def stay_any():
    a = rng.randint(0, maxt - 1)
    return a, rng.randint(a + 1, maxt)


g = []
if mode == "random":
    g = [stay_any() for _ in range(n)]
elif mode == "short":
    for _ in range(n):
        a = rng.randint(0, maxt - 1)
        g.append((a, min(maxt, a + rng.randint(1, max(1, maxt // 50)))))
elif mode == "chain":
    step = max(1, maxt // max(1, n))
    for i in range(n):
        a = (i * step) % max(1, maxt - step)
        g.append((a, a + step))
elif mode == "crowd":
    mid = maxt // 2
    for _ in range(n):
        g.append((rng.randint(0, mid - 1), rng.randint(mid + 1, maxt)))
elif mode == "same":
    a = rng.randint(0, maxt - 1)
    b = rng.randint(a + 1, maxt)
    g = [(a, b)] * n
elif mode == "nested":
    for _ in range(n):
        d = rng.randint(0, maxt // 2 - 1)
        g.append((d, maxt - d))
elif mode == "tie":
    half, mid = n // 2, maxt // 2
    g = [(mid, maxt)] * half + [(0, mid)] * half
elif mode == "span":
    for _ in range(n - 1):
        a = rng.randint(0, maxt - 3)
        g.append((a, a + rng.randint(1, 3)))
    g.insert(rng.randint(n // 3, 2 * n // 3), (0, maxt))
elif mode == "mix":
    for _ in range(n):
        r = rng.random()
        if g and r < 0.2:
            g.append(rng.choice(g))
        elif g and r < 0.45:
            a, b = rng.choice(g)
            if b < maxt:
                g.append((b, rng.randint(b + 1, maxt)))
            else:
                g.append((rng.randint(0, a - 1), a) if a > 0 else stay_any())
        else:
            g.append(stay_any())
else:
    raise SystemExit("unknown mode " + mode)
print(len(g))
print("\n".join(f"{a} {b}" for a, b in g))
