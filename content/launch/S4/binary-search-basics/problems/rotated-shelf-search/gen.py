# Args: seed n q vmode rmode qmode. Prints one test: "n q", the n building numbers of today's sheet, then the
# q asked numbers on 1 line.
# Size note: the stated limits are n <= 10^5, q <= 2 * 10^5 and numbers up to 10^9, but 3 * 10^5 numbers of
# 10 digits are 3.3 MB, far over the 900 KB input cap. So the tests with n or q near the limit use short
# numbers: 5- or 6-digit building numbers (vmode short/five) and, for 2 * 10^5 questions, mostly 1-digit
# asked numbers that are not on the sheet (qmode tiny). The tests with 10-digit numbers stop at about
# 4 * 10^4 numbers in all.
# vmode (the sorted, distinct list before it is turned):
#   big    - distinct random numbers in 1..10^9
#   short  - distinct random numbers in 1..max(2n, 99999) (short numbers for the largest tests)
#   dense  - 1, 2, ..., n
#   top    - distinct numbers near 10^9 (the largest values)
#   five   - distinct 5-digit numbers in 10000..99999 (so 1-digit asked numbers are surely missing)
# rmode (where the sheet starts):
#   rand   - a random turn 0..n-1
#   none   - no turn at all (the sheet is sorted)
#   one    - turned by 1: the largest number comes first
#   last   - turned by n - 1: the smallest number comes last
#   mid    - turned near the middle
# qmode (the asked numbers):
#   mix    - half numbers on the sheet, half numbers not on it
#   hit    - only numbers on the sheet
#   miss   - only numbers not on the sheet (between, below and above)
#   edge   - the first, last, smallest and largest numbers of the sheet, and their neighbours
#   lastpart - numbers on the sheet in the last 10% of it, or missing (the most work for a scan)
#   drop   - the numbers right around the drop and at both ends of the sheet, and their neighbours
#   tiny   - missing numbers of 1 digit (2 bytes each, so very many questions fit), and about 1 in 33 on the sheet
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "big"
rmode = args[4] if len(args) > 4 else "rand"
qmode = args[5] if len(args) > 5 else "mix"
rng = random.Random(seed)
V = 10**9

if vmode == "big":
    s = sorted(rng.sample(range(1, V + 1), n))
elif vmode == "short":
    s = sorted(rng.sample(range(1, max(2 * n, 99999) + 1), n))
elif vmode == "dense":
    s = list(range(1, n + 1))
elif vmode == "five":
    s = sorted(rng.sample(range(10000, 100000), n))
elif vmode == "top":
    s = sorted(rng.sample(range(V - 3 * n, V + 1), n))
else:
    raise SystemExit("unknown vmode " + vmode)

if rmode == "none":
    r = 0
elif rmode == "one":
    r = n - 1 if n > 1 else 0
elif rmode == "last":
    r = 1 if n > 1 else 0
elif rmode == "mid":
    r = n // 2
else:
    r = rng.randint(0, n - 1)
sheet = s[r:] + s[:r]
have = set(s)
lo, hi = s[0], s[-1]


def missing():
    for _ in range(50):
        if vmode in ("short", "five", "dense"):
            c = rng.randint(max(1, lo - 5), hi + 5)
        else:
            c = rng.choice([rng.randint(max(1, lo - 5), hi + 5), rng.randint(1, V)])
        if 1 <= c <= V and c not in have:
            return c
    c = hi + 1 if hi < V else lo - 1
    return c if c not in have and c >= 1 else s[0]


def ask():
    if qmode == "hit":
        return rng.choice(sheet)
    if qmode == "miss":
        return missing()
    if qmode == "edge":
        base = rng.choice([sheet[0], sheet[-1], s[0], s[-1]])
        c = base + rng.choice([-1, 0, 0, 1])
        return c if 1 <= c <= V else base
    if qmode == "drop":
        t = (n - r) % n   # sheet index of the smallest number
        base = sheet[(t + rng.choice([-2, -1, 0, 1])) % n] if rng.random() < 0.7 else sheet[rng.choice([0, n - 1])]
        c = base + rng.choice([-1, 0, 0, 0, 1])
        return c if 1 <= c <= V else base
    if qmode == "lastpart":
        if rng.random() < 0.5:
            return sheet[rng.randint(n - 1 - n // 10, n - 1)]
        return missing()
    if qmode == "tiny":
        if rng.random() < 0.03:
            return rng.choice(sheet)
        return rng.randint(1, 9)
    return rng.choice(sheet) if rng.random() < 0.5 else missing()


xs = [ask() for _ in range(q)]
sys.stdout.write(f"{n} {q}\n" + " ".join(map(str, sheet)) + "\n" + " ".join(map(str, xs)) + "\n")
