import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, sacks, days, kind = A
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    kk = k if full else rng.randint(1, k)
    m = sacks if full else rng.randint(1, sacks)
    d = days if full else rng.randint(1, days)
    top = 1000 if full or kind == "real" else rng.choice([3, 20, 100])
    fee = rng.randint(1, 3) if full else rng.randint(0, max(1, min(50, top // 5)))
    scrap = rng.randint(0, top)
    if kind == "dear":
        fee = rng.randint(20, 50)
    if kind == "free":
        fee = 0
    if kind == "glut":
        m, d = sacks, rng.randint(1, max(1, days // 3))
        scrap = 0
    offers = [rng.randint(0, top) for _ in range(kk)]
    if kind == "one":
        offers = [offers[0]] * kk
    if kind == "rare":
        offers = [rng.randint(0, 5) for _ in range(kk)]
        offers[rng.randrange(kk)] = 1000
    out += ["%d %d %d %d %d" % (kk, m, d, fee, scrap), " ".join(map(str, offers))]
print("\n".join(out))
