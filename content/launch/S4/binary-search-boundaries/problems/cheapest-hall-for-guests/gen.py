# Args: seed n q hmode gmode. Prints one test: "n q", n lines "c r" (capacity and rent of a hall, in
# random order), then the q guest counts g on one line.
# Size note: the stated limits are n <= 10^5, q <= 10^5 and values up to 10^9, but a test at all 3
# limits at once would be far over the 900 KB input cap. So the largest tests (hmode small / inverse /
# dupcap) keep capacities and guest counts below 10^5 and rents at 1 digit, with about 5.5 * 10^4 halls
# and 7.5 * 10^4 families; the tests with values near 10^9 have fewer halls or fewer families.
# hmode (the halls):
#   rand    - capacity and rent random in 1..10^9
#   small   - capacity in 1..99999, rent in 1..9
#   inverse - capacity in 1..99999, rent mostly falls as the capacity grows (1..9): the smallest hall
#             that fits is rarely the cheapest one
#   dupcap  - only a few different capacities (1..99999), many halls share each, rents 1..9
#   rising  - capacity in 1..99999, rent grows with the capacity (1..9): a prefix minimum instead of a
#             suffix minimum gives a rent that is too small
#   same    - every hall has the same capacity
#   tiny    - capacity and rent in 1..20 (many ties, easy to check by hand)
#   maxv    - capacity and rent in 10^9 - 1000..10^9
# gmode (the guest counts):
#   rand    - uniform in 1..(largest capacity + a little), so some answers are -1
#   exact   - exactly the capacity of a random hall (catches > instead of >=)
#   above   - more guests than any hall seats: every answer is -1
#   low     - at most the smallest capacity: every hall fits
#   over1   - 1 more than the capacity of a random hall (that hall no longer counts)
#   mix     - each query picks one of the modes above
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
hmode = args[3] if len(args) > 3 else "rand"
gmode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
B = 10**9
top = 99999 if hmode in ("small", "inverse", "dupcap", "rising") else B

if hmode == "rand":
    h = [(rng.randint(1, B), rng.randint(1, B)) for _ in range(n)]
elif hmode == "small":
    h = [(rng.randint(1, top), rng.randint(1, 9)) for _ in range(n)]
elif hmode == "inverse":
    h = []
    for _ in range(n):
        c = rng.randint(1, top)
        base = 9 - (c * 8) // top
        h.append((c, max(1, min(9, base + rng.randint(-1, 1)))))
elif hmode == "rising":
    h = []
    for _ in range(n):
        c = rng.randint(1, top)
        h.append((c, max(1, min(9, 1 + (c * 8) // top + rng.randint(-1, 1)))))
elif hmode == "dupcap":
    caps = [rng.randint(1, top) for _ in range(rng.randint(2, 30))]
    h = [(rng.choice(caps), rng.randint(1, 9)) for _ in range(n)]
elif hmode == "same":
    c = rng.randint(1, 1000)
    h = [(c, rng.randint(1, 10**6)) for _ in range(n)]
elif hmode == "tiny":
    h = [(rng.randint(1, 20), rng.randint(1, 20)) for _ in range(n)]
elif hmode == "maxv":
    h = [(rng.randint(B - 1000, B), rng.randint(B - 1000, B)) for _ in range(n)]
else:
    raise SystemExit("unknown hmode " + hmode)
rng.shuffle(h)
cmin = min(c for c, _ in h)
cmax = max(c for c, _ in h)


def one(mode):
    if mode == "exact":
        return rng.choice(h)[0]
    if mode == "over1":
        return min(B, rng.choice(h)[0] + 1)
    if mode == "above":
        return rng.randint(cmax + 1, min(B, max(cmax + 1, top))) if cmax < B else B
    if mode == "low":
        return rng.randint(1, cmin)
    return rng.randint(1, min(B, max(top if top < B else cmax, cmax + 2)))


gs = []
for _ in range(q):
    m = gmode if gmode != "mix" else rng.choice(["rand", "exact", "above", "low"])
    gs.append(one(m))

lines = [f"{n} {q}"] + [f"{c} {r}" for c, r in h] + [" ".join(map(str, gs))]
sys.stdout.write("\n".join(lines) + "\n")
