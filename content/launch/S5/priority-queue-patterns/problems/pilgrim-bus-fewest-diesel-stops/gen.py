# Args: seed t n D maxg [mode]. Prints one test file with t trips.
# n = 0 picks a random n in 0..8 for every trip (then D is the largest road length, picked at random).
# Pump positions are distinct, sorted, inside 1..D-1; every pump gives 1..maxg litres.
# Modes: random (default; f picked so that some trips need stops and some fail),
#        trap (a big pump early, a small pump exactly at the edge of the tank: driving to the
#              farthest pump and filling there loses),
#        exact (a chain of pumps where the tank is empty exactly at every pump, plus small decoys),
#        none (the diesel in the tank and in all pumps together is less than D: the answer is -1),
#        dense (tiny pumps almost everywhere and a tiny tank: many stops; used against O(n^2) ideas),
#        hole (plenty of diesel in total but one stretch nothing can bridge: the answer is -1),
#        short (a chain that ends exactly at D, or one litre before it, about half each),
#        lure (small pumps lead up the road and huge pumps stand just past what the first tank reaches).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, d0, maxg = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def positions(n, dist):
    n = min(n, dist - 1)
    return sorted(rng.sample(range(1, dist), n)) if n > 0 else []


def trip():
    dist = d0 if n0 > 0 else rng.randint(2, d0)
    n = n0 if n0 > 0 else rng.randint(0, 8)
    if mode == "trap":
        dist = max(dist, 40)
        fuel = rng.randint(dist // 4, dist // 3)
        big_x = rng.randint(1, fuel // 2)
        small_x = fuel
        pumps = {big_x: rng.randint(dist - big_x, dist), small_x: rng.randint(1, max(1, dist // 10))}
        for x in positions(n, dist):
            if x not in pumps and x > fuel:
                pumps[x] = rng.randint(1, max(1, dist // 10))
        xs = sorted(pumps)
        return dist, fuel, xs, [pumps[x] for x in xs]
    if mode == "exact":
        dist = max(dist, n + 2)
        chain = positions(max(1, n), dist)
        fuel = chain[0]
        pumps = {}
        for i, x in enumerate(chain):
            nxt = chain[i + 1] if i + 1 < len(chain) else dist
            pumps[x] = nxt - x
        for x in positions(n // 2, dist):
            if x not in pumps:
                pumps[x] = rng.randint(1, 2)
        xs = sorted(pumps)
        return dist, fuel, xs, [min(pumps[x], 10**9) for x in xs]
    if mode in ("hole", "short", "lure"):
        dist = max(dist, 4 * n + 40)
        if mode == "short":
            chain = positions(max(1, n), dist)
            pumps = [b - a for a, b in zip(chain, chain[1:] + [dist])]
            pumps[-1] -= rng.randint(0, 1)
            if pumps[-1] == 0:
                pumps[-1] = 1
            return dist, chain[0], chain, pumps
        if mode == "hole":
            cut = dist // 3
            xs = sorted(rng.sample(range(1, cut), min(n // 2, cut - 1)))
            xs += sorted(rng.sample(range(2 * cut + 1, dist), min(n - len(xs), dist - 2 * cut - 1)))
            fuel = rng.randint(cut // 2, cut)
            left = max(1, (cut // 2) // max(1, len(xs)))
            return dist, fuel, xs, [rng.randint(1, left) if x < cut else rng.randint(1, maxg) for x in xs]
        fuel = dist // 4
        step = max(1, fuel // max(1, n // 2))
        pumps = {x: step for x in range(step, fuel + 1, step)}
        for x in rng.sample(range(fuel + 1, dist), min(n // 2, dist - fuel - 1)):
            pumps[x] = rng.randint(1, maxg)
        xs = sorted(pumps)
        return dist, fuel, xs, [pumps[x] for x in xs]
    xs = positions(n, dist)
    if mode == "dense":
        gs = [rng.randint(1, maxg) for _ in xs]
        fuel = rng.randint(1, 3)
        return dist, fuel, xs, gs
    gs = [rng.randint(1, maxg) for _ in xs]
    if mode == "none":
        fuel = rng.randint(1, max(1, dist // 3))
        while xs and fuel + sum(gs) >= dist:
            k = rng.randrange(len(xs))
            xs.pop(k)
            gs.pop(k)
        if fuel >= dist:
            fuel = max(1, dist - 1)
        return dist, fuel, xs, gs
    r = rng.random()
    if r < 0.1:
        fuel = rng.randint(dist, min(10**9, 2 * dist))
    elif r < 0.55:
        fuel = rng.randint(1, max(1, dist // 4))
    else:
        fuel = rng.randint(1, max(1, dist // 2))
    return dist, fuel, xs, gs


lines = [str(t)]
for _ in range(t):
    dist, fuel, xs, gs = trip()
    lines.append(f"{len(xs)} {dist} {fuel}")
    for x, g in zip(xs, gs):
        lines.append(f"{x} {g}")
print("\n".join(lines))
