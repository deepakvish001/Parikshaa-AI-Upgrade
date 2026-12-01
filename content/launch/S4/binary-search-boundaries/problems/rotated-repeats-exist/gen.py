# Args: seed n q vmode rot qmode. Prints one test: "n q", the n tray prices a[1..n] (a sorted list with
# repeats, turned), then q asked prices, one per line.
# Size note: the stated limits are n <= 10^5, q <= 2 * 10^5 and prices up to 10^9, but a test at all 3 limits
# at once would be far over the 900 KB input cap. So the largest tests (n = 10^5 with q = 1.2 * 10^5) use
# prices of at most 3 digits (vmode tiny), the tests near n = 10^5 or q = 2 * 10^5 alone use prices of at
# most 5 digits, and the tests with 10-digit prices use a smaller n and q.
# vmode (the sorted prices before the turn):
#   rand  - random in 1..10^9, sorted (repeats are rare)
#   big   - like rand, but every price is 9 or 10 digits
#   small - drawn from about n/20 different prices in 1..99998 (all even), sorted: many repeats
#   tiny  - drawn from 50..300 different even prices in 2..998 (3 digits at most, for the largest tests)
#   dup   - only 2..5 different prices, long runs of equal prices
#   flat  - one price c on almost every tray, plus a short block of a larger price (the hard case: the
#           ends look the same, so the turn cannot be found by comparing with the ends)
#   same  - every tray has the same price
#   dist  - all prices different, in 1..10^9
#   edges - prices 1 and 10^9 at the ends of the sorted list
# rot (how far the sorted list is turned to the right):
#   none - not turned; rand - random 0..n-1; one - 1; last - n-1; mid - n//2
#   split - a turn that cuts a run of equal prices in two (falls back to rand when there is none)
# qmode (the asked prices):
#   mix     - half present prices, half absent ones
#   absent  - all absent (an odd number in vmode small/tiny, so a scan never stops early)
#   present - all present
#   ends    - the first and last listed price, the smallest and largest, and their neighbours +-1
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "rand"
rot = args[4] if len(args) > 4 else "rand"
qmode = args[5] if len(args) > 5 else "mix"
rng = random.Random(seed)
V = 10**9

if vmode == "rand":
    b = [rng.randint(1, V) for _ in range(n)]
elif vmode == "big":
    b = [rng.randint(10**8, V) for _ in range(n)]
elif vmode == "small":
    pool = [2 * rng.randint(1, 49999) for _ in range(max(1, n // 20))]
    b = [rng.choice(pool) for _ in range(n)]
elif vmode == "tiny":
    pool = [2 * rng.randint(1, 499) for _ in range(rng.randint(50, 300))]
    b = [rng.choice(pool) for _ in range(n)]
elif vmode == "dup":
    pool = [rng.randint(1, 1000) for _ in range(rng.randint(2, 5))]
    b = [rng.choice(pool) for _ in range(n)]
elif vmode == "flat":
    c = rng.randint(10, 90000)
    k = max(1, min(n - 1, rng.randint(1, max(1, n // 50)))) if n > 1 else 0
    b = [c] * (n - k) + [c + rng.randint(1, 9)] * k
elif vmode == "same":
    b = [rng.randint(1, 99999)] * n
elif vmode == "dist":
    b = rng.sample(range(1, V + 1), n)
elif vmode == "edges":
    b = [1] + [rng.randint(1, V) for _ in range(max(0, n - 2))] + ([V] if n > 1 else [])
else:
    raise SystemExit("unknown vmode " + vmode)
b.sort()

if rot == "none":
    k = 0
elif rot == "one":
    k = 1 % n
elif rot == "last":
    k = n - 1
elif rot == "mid":
    k = n // 2
elif rot == "split":
    cuts = [i for i in range(1, n) if b[i - 1] == b[i]]
    k = (n - rng.choice(cuts)) % n if cuts else rng.randint(0, n - 1)
else:
    k = rng.randint(0, n - 1)
a = b[n - k:] + b[:n - k] if k else b[:]

present = sorted(set(a))
pset = set(present)


def absent():
    if vmode == "small":
        return 2 * rng.randint(0, 49999) + 1
    if vmode == "tiny":
        return 2 * rng.randint(0, 499) + 1
    while True:
        lo = max(1, present[0] - 3)
        hi = min(V, present[-1] + 3)
        x = rng.randint(lo, hi) if rng.random() < 0.7 else rng.randint(1, V)
        if x not in pset:
            return x


def ends():
    cand = [a[0], a[-1], present[0], present[-1]]
    for v in list(cand):
        cand += [v - 1, v + 1]
    v = rng.choice(cand)
    return min(V, max(1, v))


qs = []
for i in range(q):
    if qmode == "absent":
        qs.append(absent())
    elif qmode == "present":
        qs.append(rng.choice(a))
    elif qmode == "ends":
        qs.append(ends())
    else:
        qs.append(rng.choice(a) if rng.random() < 0.5 else absent())
lines = [f"{n} {q}", " ".join(map(str, a))] + [str(x) for x in qs]
sys.stdout.write("\n".join(lines) + "\n")
