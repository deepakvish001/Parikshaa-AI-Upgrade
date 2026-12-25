# Args: seed t n L maxc [mode]. Prints one test with t lanes, each of length L with n offers.
# n = 0 picks a random n in 1..8 for every lane (and L = 0 a random length in 1..30).
# Most lanes are fully covered: a "backbone" of offers cuts [0, L) into pieces, then random offers are added.
# Modes: random (default),
#        gap (one metre [g, g + 1) is left without any offer: the answer is -1),
#        handover (cheap offers that end exactly where pricier ones start: an offer whose r equals the
#                  current metre must not be used),
#        costly (long offers with costs near 10^4: the total passes 2^31),
#        mixed (a bit of everything),
#        undercut (one costly offer over the whole lane and many short cheaper ones that start while it runs:
#                  staying with the chosen painter until the offer ends costs too much).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, L0, maxc = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def lane(n, L, kind):
    offers = []
    if kind == "handover":
        cuts = sorted(set([0, L] + rng.sample(range(1, L), min(L - 1, max(1, n // 3 - 1)))))
        for a, b in zip(cuts, cuts[1:]):
            offers.append((a, b, rng.randint(1, max(1, maxc // 10))))  # cheap piece
            offers.append((b - 1 if b - 1 > a else a, b, maxc))
            if b < L:
                offers.append((b, rng.randint(b + 1, L), rng.randint(maxc // 2 + 1, maxc)))
        while len(offers) < n:
            l = rng.randint(0, L - 1)
            offers.append((l, rng.randint(l + 1, min(L, l + 3)), rng.randint(1, maxc)))
        rng.shuffle(offers)
        return offers
    if kind == "undercut":
        offers.append((0, L, maxc))
        while len(offers) < n:
            l = rng.randint(0, L - 1)
            offers.append((l, min(L, l + rng.randint(1, max(1, 2 * L // n))), rng.randint(1, max(1, maxc // 2))))
        rng.shuffle(offers)
        return offers
    k = rng.randint(1, max(1, min(n // 2, L)))
    cuts = sorted(set([0, L] + rng.sample(range(1, L), min(L - 1, k - 1)))) if L > 1 else [0, L]
    for a, b in zip(cuts, cuts[1:]):
        hi = maxc if kind != "costly" else maxc
        lo = 1 if kind != "costly" else max(1, maxc - 10)
        offers.append((a, b, rng.randint(lo, hi)))
    while len(offers) < n:
        span = rng.choice([1, 3, max(1, L // 10), max(1, L // 2), L])
        l = rng.randint(0, L - 1)
        r = rng.randint(l + 1, min(L, l + span))
        c = rng.randint(1, maxc) if kind != "costly" else rng.randint(max(1, maxc - 10), maxc)
        offers.append((l, r, c))
    if kind == "gap" and L >= 2:
        g = rng.randint(0, L - 1)
        cut = []
        for l, r, c in offers:
            if l <= g < r:
                if l < g:
                    cut.append((l, g, c))
                if g + 1 < r:
                    cut.append((g + 1, r, c))
            else:
                cut.append((l, r, c))
        offers = cut if cut else [(0, g, 1)] if g > 0 else [(1, L, 1)]
    rng.shuffle(offers)
    return offers


lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 8)
    L = L0 if L0 > 0 else rng.randint(1, 30)
    kind = mode if mode != "mixed" else rng.choice(["random", "gap", "handover", "costly"])
    if kind in ("gap", "handover") and L < 2:
        kind = "random"
    offers = lane(n, L, kind)
    lines.append(f"{L} {len(offers)}")
    for l, r, c in offers:
        lines.append(f"{l} {r} {c}")
print("\n".join(lines))
