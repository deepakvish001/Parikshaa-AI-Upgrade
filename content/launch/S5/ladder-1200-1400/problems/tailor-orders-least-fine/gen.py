# Args: seed n maxv mode. Prints one test with 1 <= t, w <= maxv.
# Modes: random, ties (many orders with the same ratio t / w), trap (long orders with big fines
#        mixed with short orders with tiny fines: shortest-first and heaviest-first both go wrong),
#        equalw (all fines equal: shortest-first is right here), equalt (all times equal:
#        heaviest-first is right here), big (values near maxv: the largest totals),
#        close (every ratio t / w is in [1, 2): a whole-number division sees them all as equal),
#        diff (t and w differ by at most 3: sorting by t - w instead of t / w goes wrong).
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
t, w = [], []
for _ in range(n):
    if mode == "close":
        a = rng.randint(1, maxv)
        t.append(a)
        w.append(rng.randint(a // 2 + 1, a))
    elif mode == "diff":
        a = rng.randint(1, maxv)
        t.append(a)
        w.append(max(1, min(maxv, a + rng.randint(-3, 3))))
    elif mode == "ties":
        a, b = rng.choice([(1, 2), (2, 1), (3, 3), (1, 1)])
        k = rng.randint(1, max(1, maxv // 3))
        t.append(min(maxv, a * k))
        w.append(min(maxv, b * k))
    elif mode == "trap":
        if rng.random() < 0.5:
            t.append(rng.randint(maxv // 2, maxv))
            w.append(rng.randint(maxv // 2, maxv))
        else:
            t.append(rng.randint(1, max(1, maxv // 20)))
            w.append(rng.randint(1, max(1, maxv // 50)))
    elif mode == "equalw":
        t.append(rng.randint(1, maxv))
        w.append(maxv // 2 + 1)
    elif mode == "equalt":
        t.append(maxv // 2 + 1)
        w.append(rng.randint(1, maxv))
    elif mode == "big":
        t.append(rng.randint(max(1, maxv - 10), maxv))
        w.append(rng.randint(max(1, maxv - 10), maxv))
    else:
        t.append(rng.randint(1, maxv))
        w.append(rng.randint(1, maxv))
print(n)
print(" ".join(map(str, t)))
print(" ".join(map(str, w)))
