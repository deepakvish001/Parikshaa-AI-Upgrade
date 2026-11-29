# Args: seed n mode. Prints one test. Every team name is different.
# Modes:
#   small  - g in 1..6, w in 0..g: many equal ratios (1/2 = 2/4 = 3/6; the brute checks these)
#   random - g anywhere in 1..10^9, w in 0..g
#   near   - pairs of teams whose ratios differ by exactly 1 / (g_a * g_b) with g near 10^9
#            (equal as doubles); the team with the lower ratio has more games
#   equal  - few different ratios, each shared by many teams with different game counts
#   ends   - only ratios 0 and 1 (w = 0 or w = g), many equal game counts
#   big    - g and w near 10^9 (differences of cross products far beyond 32 bits)
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
B = 10**9

names, seen = [], set()
while len(names) < n:
    s = "".join(rng.choice(string.ascii_lowercase) for _ in range(rng.randint(1, 8)))
    if s not in seen:
        seen.add(s)
        names.append(s)


def near_pair():
    while True:
        ga = rng.randint(9 * 10**8, B - 1)
        gb = rng.randint(ga + 1, B)
        try:
            wa = pow(gb, -1, ga)
        except ValueError:
            continue
        wb = (wa * gb - 1) // ga
        if 0 <= wb <= gb and wa * gb - wb * ga == 1:
            return (wa, ga), (wb, gb)


rows = []
if mode == "near":
    while len(rows) < n:
        hi, lo = near_pair()
        rows.append(lo)
        if len(rows) < n:
            rows.append(hi)
else:
    ratios = [(rng.randint(0, 7), 7) for _ in range(4)]
    for _ in range(n):
        if mode == "small":
            g = rng.randint(1, 6)
            rows.append((rng.randint(0, g), g))
        elif mode == "equal":
            p, q = rng.choice(ratios)
            k = rng.choice([1, 2, 3, 10, 1000, 10**6])
            rows.append((p * k, q * k))
        elif mode == "ends":
            g = rng.choice([1, 5, 10**9])
            rows.append((rng.choice([0, g]), g))
        elif mode == "big":
            g = rng.randint(B - 10**5, B)
            rows.append((rng.randint(g - 10**5, g), g))
        else:
            g = rng.randint(1, B)
            rows.append((rng.randint(0, g), g))
print(n)
print("\n".join(f"{names[i]} {w} {g}" for i, (w, g) in enumerate(rows)))
