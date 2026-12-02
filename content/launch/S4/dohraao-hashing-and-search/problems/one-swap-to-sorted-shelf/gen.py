# Args: seed n maxv mode. Prints one test: "n", then the n prices p[1..n].
# Size note: the statement allows n up to 10^5 and prices up to 10^9, but 10^5 values of 11 bytes
# would pass the 900 KB test cap. So the tests with n = 10^5 use maxv <= 10^6 (at most 8 bytes per
# value), and the tests with prices up to 10^9 use n up to 7 * 10^4.
# Modes (every mode starts from a random non-decreasing row with values in 1..maxv):
#   sorted   - left as it is (answer 0 0)
#   swap2    - 2 random tins with different prices are swapped (answer: those 2 places)
#   swapends - the first and the last tin are swapped (needs p[1] < p[n] in the sorted row)
#   swapadj  - 2 neighbouring tins with different prices are swapped
#   two      - 2 separate swaps (4 wrong places, answer -1)
#   cycle3   - 3 tins with different prices moved in a circle (answer -1)
#   random   - every price random, not sorted at all (almost always -1)
# Use a small maxv (like 3) for many equal prices: then the swapped price often sits in a run of equal
# prices, which breaks "swap the ends of the first and the last drop".
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "swap2"
rng = random.Random(seed)

p = sorted(rng.randint(1, maxv) for _ in range(n))


def pick_pair():
    # 2 places i < j with p[i] < p[j]; returns None if every price is equal
    if p[0] == p[-1]:
        return None
    while True:
        i, j = sorted(rng.sample(range(n), 2))
        if p[i] < p[j]:
            return i, j


if mode == "sorted":
    pass
elif mode == "swap2":
    ij = pick_pair()
    if ij:
        i, j = ij
        p[i], p[j] = p[j], p[i]
elif mode == "swapends":
    if p[0] == p[-1]:
        p[0] = max(1, p[-1] - 1) if p[-1] > 1 else p[0]
        if p[0] == p[-1]:
            p[-1] = p[0] + 1
    p[0], p[-1] = p[-1], p[0]
elif mode == "swapadj":
    cand = [i for i in range(n - 1) if p[i] < p[i + 1]]
    if cand:
        i = rng.choice(cand)
        p[i], p[i + 1] = p[i + 1], p[i]
elif mode == "two":
    distinct_steps = [i for i in range(n - 1) if p[i] < p[i + 1]]
    if len(distinct_steps) >= 2:
        # swap across 2 different steps so the 2 swaps touch 4 different places
        a, b = sorted(rng.sample(distinct_steps, 2))
        p[a], p[a + 1] = p[a + 1], p[a]
        if b == a + 1:
            # neighbouring steps: move the second swap further right if possible
            later = [x for x in distinct_steps if x > a + 1]
            b = later[0] if later else b
        if b != a + 1:
            p[b], p[b + 1] = p[b + 1], p[b]
elif mode == "cycle3":
    vals = sorted(set(p))
    if len(vals) >= 3:
        x, y, z = sorted(rng.sample(vals, 3))
        i = p.index(x)
        j = p.index(y)
        k = p.index(z)
        p[i], p[j], p[k] = y, z, x
else:
    p = [rng.randint(1, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, p)))
