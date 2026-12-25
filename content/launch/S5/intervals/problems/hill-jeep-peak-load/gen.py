# Args: seed n L maxc mode. Prints one test: n groups (c a b) on a route with stops 0..L.
# Modes:
#   random  any group
#   short   short rides
#   long    long rides (many groups ride together)
#   crowd   every group rides across the middle stretch (the load gets huge)
#   swap    groups that get off exactly where others get on (the alight-first rule matters)
#   full    almost every group rides the whole route (adding stretch by stretch is too slow)
#   plateau the same load on many stretches, with the peak reached at several stops
#   twin    the same bookings copied into 20 separate blocks of the road: the peak comes back in every block,
#           so the first such stretch and the count over all of them both matter
import random
import sys

args = sys.stdin.readline().split()
seed, n, L, maxc = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def ride(maxlen):
    a = rng.randint(0, L - 1)
    return a, min(L, a + rng.randint(1, max(1, maxlen)))


cuts = rng.sample(range(1, L), min(3, L - 1)) if L > 1 else [1]
g = []
if mode == "twin":
    blocks = 20
    w = L // blocks
    base = []
    for _ in range(n // blocks):
        a = rng.randint(0, w // 2)
        base.append((rng.randint(1, maxc), a, rng.randint(a + 1, w - 1)))
    g = [(c, a + j * w, b + j * w) for j in range(blocks) for c, a, b in base]
    rng.shuffle(g)
    n = len(g)
for k in range(n if mode != "twin" else 0):
    c = rng.randint(1, maxc)
    if mode == "short":
        a, b = ride(max(1, L // 50))
    elif mode == "long":
        a, b = ride(L)
    elif mode == "crowd":
        mid = L // 2
        a, b = rng.randint(0, mid - 1) if mid > 0 else 0, rng.randint(mid + 1, L) if mid + 1 <= L else L
        if a >= b:
            a, b = 0, L
        c = rng.randint(max(1, maxc - maxc // 10), maxc)
    elif mode == "full":
        a = rng.randint(0, min(10, L - 1))
        b = max(a + 1, L - rng.randint(0, 10))
    elif mode == "swap":
        cut = rng.choice(cuts)
        if k % 2 == 0:
            a, b = rng.randint(0, cut - 1), cut
        else:
            a, b = cut, rng.randint(cut + 1, L) if cut < L else L
            if a >= b:
                a, b = cut - 1, cut
    elif mode == "plateau":
        # groups with the same c that hand over at fixed stops: equal loads on many stretches
        step = max(1, L // 8)
        a = rng.randrange(0, max(1, L - step), step)
        b = min(L, a + step)
        c = maxc
    else:
        a, b = ride(L // 3 + 1)
    g.append((c, a, b))
print(n, L)
print("\n".join(f"{c} {a} {b}" for c, a, b in g))
