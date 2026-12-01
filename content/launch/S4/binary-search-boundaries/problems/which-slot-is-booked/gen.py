# Args: seed n q imode tmode. Prints one test: "n q", n lines "s d" (booking i holds minutes s .. s + d - 1;
# sorted by start, no 2 bookings share a minute), then the q query minutes on one line.
# Size note: the stated limits are n <= 10^5, q <= 10^5 and minutes up to 10^9, but a test at all 3 limits
# at once would be far over the 900 KB input cap. So the largest tests (imode short / spoint) keep every
# minute below 10^5 (at most 5 digits) and every length at 1 digit, and stop at about 5.5 * 10^4 bookings
# with 7.5 * 10^4 queries; the tests with minutes near 10^9 have fewer bookings or fewer queries.
# imode (the bookings):
#   spread - 2n different minutes from 0..10^9 + 1, paired up in order: booking i runs from v[2i] up to
#            v[2i + 1] - 1, so there is always a free minute after a booking
#   short  - starts from 0..99989, lengths 1..9 (the next booking may start right after)
#   points - n different start minutes from 0..10^9, every booking lasts 1 minute
#   spoint - points with start minutes from 0..99999
#   touch  - every booking starts the minute the previous one ends: no free minute between them
#   mixed  - small minutes; a mix of 1-minute bookings, touching bookings and gaps
#   edges  - the first booking starts at minute 0 and the last one ends at minute 10^9
# tmode (the query minutes):
#   rand   - uniform over the minute range of the test
#   inside - a random booking, a random minute inside it
#   ends   - exactly s, exactly s + d - 1, or 1 minute before s, or exactly s + d, of a random booking
#   gaps   - free minutes only: between bookings, before the first or after the last
#   late   - minutes from the start of the last booking to the end of the range (a scan walks every booking)
#   mix    - each query picks one of the modes above
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
imode = args[3] if len(args) > 3 else "spread"
tmode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
B = 10**9
small = imode in ("short", "spoint", "mixed")
top = 99999 if small else B

if imode == "spread":
    v = sorted(rng.sample(range(0, B + 2), 2 * n))
    s = v[0::2]
    d = [v[2 * i + 1] - v[2 * i] for i in range(n)]
elif imode == "short":
    s = sorted(rng.sample(range(0, 99990), n))
    d = [rng.randint(1, min(9, s[i + 1] - s[i])) if i + 1 < n else rng.randint(1, 9) for i in range(n)]
elif imode in ("points", "spoint"):
    s = sorted(rng.sample(range(0, top + 1), n))
    d = [1] * n
elif imode == "touch":
    s, d = [], []
    cur = rng.randint(0, 1000)
    for _ in range(n):
        s.append(cur)
        d.append(rng.randint(1, 50))
        cur += d[-1]
elif imode == "mixed":
    s, d = [], []
    cur = rng.randint(0, 5)
    for _ in range(n):
        s.append(cur)
        d.append(rng.choice([1, 1, 2, 4, 9]))
        cur += d[-1] + rng.choice([0, 0, 1, 3])
elif imode == "edges":
    v = sorted(rng.sample(range(1, B + 1), 2 * n - 2)) if n > 1 else []
    v = [0] + v + [B + 1]
    s = v[0::2]
    d = [v[2 * i + 1] - v[2 * i] for i in range(n)]
else:
    raise SystemExit("unknown imode " + imode)
assert s[-1] + d[-1] - 1 <= B
top = max(top, s[-1] + d[-1] - 1)   # small tests keep t within 5 digits when they can


def free_minute():
    k = rng.randint(0, n)
    lo = 0 if k == 0 else s[k - 1] + d[k - 1]
    hi = top if k == n else s[k] - 1
    if lo > hi:
        return None
    return rng.randint(lo, hi)


def one(mode):
    if mode == "inside":
        i = rng.randrange(n)
        return rng.randint(s[i], s[i] + d[i] - 1)
    if mode == "ends":
        i = rng.randrange(n)
        return max(0, min(B, rng.choice([s[i], s[i] + d[i] - 1, s[i] - 1, s[i] + d[i]])))
    if mode == "gaps":
        for _ in range(20):
            t = free_minute()
            if t is not None:
                return t
        return rng.randint(0, top)
    if mode == "late":
        return rng.randint(s[-1], top)
    return rng.randint(0, top)


ts = []
for _ in range(q):
    m = tmode if tmode != "mix" else rng.choice(["rand", "inside", "ends", "gaps", "late"])
    ts.append(one(m))

lines = [f"{n} {q}"] + [f"{a} {b}" for a, b in zip(s, d)] + [" ".join(map(str, ts))]
sys.stdout.write("\n".join(lines) + "\n")
