# Args: seed n1 n2 dmax smax mode. Prints one input: "n1 n2", then n1 lines "d s" for belt 1 and
# n2 lines "d s" for belt 2, with 0 <= d <= dmax and 1 <= s <= smax.
#   mode - "rand": every d and s at random; "ties": belt 2 copies belt 1's gaps (cut or padded),
#          so many parcels arrive at the same moment on both belts; "zero": most gaps are 0, so
#          parcels pile up; "burst": groups of parcels at once, then a long pause (dmax) between
#          groups, so the station is often idle
import random
import sys

args = sys.stdin.readline().split()
seed, n1, n2, dmax, smax = (int(v) for v in args[:5])
mode = args[5]
rng = random.Random(seed)
assert 0 <= n1 and 0 <= n2 and 1 <= n1 + n2 <= 100000
assert 0 <= dmax <= 10**12 and 1 <= smax <= 10**9


def gaps(count):
    if mode == "zero":
        return [0 if rng.random() < 0.8 else rng.randint(0, dmax) for _ in range(count)]
    if mode == "burst":
        return [dmax if rng.random() < 0.1 else rng.randint(0, min(dmax, 2)) for _ in range(count)]
    return [rng.randint(0, dmax) for _ in range(count)]


g1 = gaps(n1)
if mode == "ties":
    g2 = (g1 + gaps(n2))[:n2]
    if g2:
        g2[0] = g1[0] if g1 else g2[0]
else:
    g2 = gaps(n2)
lines = [f"{n1} {n2}"]
for d in g1:
    lines.append(f"{d} {rng.randint(1, smax)}")
for d in g2:
    lines.append(f"{d} {rng.randint(1, smax)}")
sys.stdout.write("\n".join(lines) + "\n")
