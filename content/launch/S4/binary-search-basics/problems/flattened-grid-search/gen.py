# Args: seed n m q vmode qmode. Prints one test: "n m q", n lines of m parcel codes (increasing in reading
# order: left to right, then the next shelf), then the q asked codes on 1 line.
# Size note: the stated limits are n * m <= 10^5, q <= 2 * 10^5 and codes up to 10^9, but 3 * 10^5 codes of
# 10 digits are 3.3 MB, far over the 900 KB input cap. So the tests with n * m or q near the limit use short
# codes: 5- or 6-digit codes on the rack (vmode short/five) and, for 2 * 10^5 questions, mostly 1-digit asked
# codes that are not on the rack (qmode tiny). The tests with 10-digit codes stop at about 4 * 10^4 codes.
# vmode (the n * m codes, strictly increasing in reading order):
#   big    - distinct random codes in 1..10^9
#   short  - distinct random codes in 1..max(2nm, 99999)
#   five   - distinct 5-digit codes in 10000..99999 (so 1-digit asked codes are surely missing)
#   dense  - 1, 2, ..., n * m
#   top    - distinct codes near 10^9
#   gaps   - codes with a big jump between shelves (the last code of a shelf is far below the next first)
# qmode (the asked codes):
#   mix    - half on the rack, half missing
#   hit    - only codes on the rack
#   miss   - only missing codes (between, below and above)
#   edge   - first and last codes of shelves, and their neighbours
#   ends   - only the first and last codes of the whole rack, their neighbours, and codes below and above all
#   gap    - codes on each side of the jump between 2 shelves, and codes inside the jump
#   tiny   - missing codes of 1 digit, and about 1 in 33 on the rack
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, q = int(args[0]), int(args[1]), int(args[2]), int(args[3])
vmode = args[4] if len(args) > 4 else "big"
qmode = args[5] if len(args) > 5 else "mix"
rng = random.Random(seed)
V = 10**9
N = n * m

if vmode == "big":
    s = sorted(rng.sample(range(1, V + 1), N))
elif vmode == "short":
    s = sorted(rng.sample(range(1, max(2 * N, 99999) + 1), N))
elif vmode == "five":
    s = sorted(rng.sample(range(10000, 100000), N))
elif vmode == "dense":
    s = list(range(1, N + 1))
elif vmode == "top":
    s = sorted(rng.sample(range(V - 3 * N, V + 1), N))
elif vmode == "gaps":
    s, cur = [], 0
    for r in range(n):
        cur += rng.randint(1000, 5000)
        for c in range(m):
            cur += rng.randint(1, 3)
            s.append(cur)
else:
    raise SystemExit("unknown vmode " + vmode)

have = set(s)
lo, hi = s[0], s[-1]
firsts = [s[r * m] for r in range(n)]
lasts = [s[r * m + m - 1] for r in range(n)]


def missing():
    for _ in range(50):
        if vmode in ("short", "five", "dense", "gaps"):
            c = rng.randint(max(1, lo - 5), hi + 5)
        else:
            c = rng.choice([rng.randint(max(1, lo - 5), hi + 5), rng.randint(1, V)])
        if 1 <= c <= V and c not in have:
            return c
    c = hi + 1 if hi < V else lo - 1
    return c if c >= 1 and c not in have else s[0]


def ask():
    if qmode == "hit":
        return rng.choice(s)
    if qmode == "miss":
        return missing()
    if qmode == "edge":
        base = rng.choice(firsts + lasts)
        c = base + rng.choice([-1, 0, 0, 1])
        return c if 1 <= c <= V else base
    if qmode == "ends":
        c = rng.choice([lo, hi, lo - 1, lo + 1, hi - 1, hi + 1, rng.randint(1, lo), rng.randint(hi, V)])
        return c if 1 <= c <= V else lo
    if qmode == "gap":
        r = rng.randrange(n)
        nxt = firsts[r + 1] if r + 1 < n else min(V, lasts[r] + 1000)
        c = rng.choice([lasts[r], nxt, lasts[r] + 1, max(1, nxt - 1), rng.randint(lasts[r], nxt)])
        return c
    if qmode == "tiny":
        if rng.random() < 0.03:
            return rng.choice(s)
        return rng.randint(1, 9)
    return rng.choice(s) if rng.random() < 0.5 else missing()


lines = [f"{n} {m} {q}"]
for r in range(n):
    lines.append(" ".join(map(str, s[r * m:(r + 1) * m])))
lines.append(" ".join(str(ask()) for _ in range(q)))
sys.stdout.write("\n".join(lines) + "\n")
