# Args: seed pairs idhi [mode]. Prints one test: 2 * pairs + 1 scans, every badge twice except one.
# Modes: rand (default: lone badge random, scans shuffled), lonemax (the lone badge is 1000000),
#        loneeven (the lone badge is even and some paired badges are smaller and odd),
#        adjacent (each pair is scanned back to back), lonefirst, lonelast (the lone scan is first / last).
import random
import sys

args = sys.stdin.readline().split()
seed, pairs, idhi = map(int, args[:3])
mode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)
need = pairs + 1
if mode == "lonemax":
    lone = 1000000
    others = rng.sample(range(1, min(idhi, 999999) + 1), pairs)
elif mode == "loneeven":
    lone = 2 * rng.randint(max(1, idhi // 4), idhi // 2)
    pool = [x for x in rng.sample(range(1, idhi + 1), min(idhi, need + 5)) if x != lone]
    others = pool[:pairs]
    if pairs > 0 and not any(x % 2 == 1 and x < lone for x in others):
        others[0] = 1 if lone != 1 else 3
else:
    chosen = rng.sample(range(1, idhi + 1), need)
    lone, others = chosen[0], chosen[1:]
if mode == "adjacent":
    scans = []
    for x in others:
        scans += [x, x]
    scans.insert(rng.randint(0, len(scans) // 2) * 2, lone)
else:
    scans = others + others
    rng.shuffle(scans)
    if mode == "lonefirst":
        scans = [lone] + scans
    elif mode == "lonelast":
        scans = scans + [lone]
    else:
        scans.insert(rng.randint(0, len(scans)), lone)
print(len(scans))
print(" ".join(map(str, scans)))
