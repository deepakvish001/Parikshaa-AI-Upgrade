# Args: seed t total mode [cap]. Prints t tests whose letter totals add up to exactly `total`
# (every test gets at least 1 letter, and at most `cap` letters when cap is given, so the brute
# force stays fast on the small groups). Each test is 1 line of 26 counts for a..z.
# Modes:
#   random  - counts spread at random over a random set of letters (often 2+ odd counts: -1)
#   yes     - at most 1 odd count, so a palindrome exists (odd totals get exactly 1 odd letter)
#   no      - at least 2 odd counts (tests with total 1 still get 1 letter; they are "yes")
#   bigodd  - like yes, and the odd letter has a large count (3 or more when the total allows)
#   wide    - like yes, with as many different letters as possible
#   single  - every test uses 1 letter only (always a palindrome)
#   mix     - each test picks yes or no at random
import random
import sys

args = sys.stdin.readline().split()
seed, t, total = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
cap = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)

if cap:
    # every test gets 1 letter, the rest is handed out 1 by 1 to tests below the cap
    assert t <= total <= t * cap
    sizes = [1] * t
    open_ = [i for i in range(t) if sizes[i] < cap]
    for _ in range(total - t):
        i = rng.choice(open_)
        sizes[i] += 1
        if sizes[i] == cap:
            open_.remove(i)
else:
    # split total into t parts, each >= 1
    cuts = sorted(rng.sample(range(1, total), t - 1)) if t > 1 else []
    sizes = [b - a for a, b in zip([0] + cuts, cuts + [total])]


def spread(amount, letters):
    c = [0] * 26
    for _ in range(amount):
        c[rng.choice(letters)] += 1
    return c


def spread_fast(amount, letters):
    # random composition of amount into len(letters) parts (some may be 0)
    k = len(letters)
    if amount == 0:
        return [0] * 26
    pts = sorted(rng.randint(0, amount) for _ in range(k - 1))
    parts = [b - a for a, b in zip([0] + pts, pts + [amount])]
    c = [0] * 26
    for L, p in zip(letters, parts):
        c[L] += p
    return c


def letters_for(m, wide=False):
    k = 26 if wide else rng.randint(1, 26)
    k = max(1, min(k, m))
    return rng.sample(range(26), k)


def make_yes(m, wide=False, bigodd=False):
    pairs = m // 2
    letters = letters_for(max(1, pairs), wide)
    c = [2 * x for x in spread_fast(pairs, letters)]
    if m % 2 == 1:
        if bigodd:
            # give the odd letter at least 3 copies when possible
            cand = [i for i in range(26) if c[i] >= 2] or [rng.randrange(26)]
            c[rng.choice(cand)] += 1
        else:
            c[rng.randrange(26)] += 1
    return c


def make_no(m):
    if m < 2:
        return make_yes(m)
    # start from a "yes" of size m - 2 (or m - 1 parity-wise) and add 2 different odd letters
    while True:
        c = make_yes(m - 2) if m - 2 > 0 else [0] * 26
        evens = [i for i in range(26) if c[i] % 2 == 0]
        if len(evens) >= 2:
            a, b = rng.sample(evens, 2)
            c[a] += 1
            c[b] += 1
            if sum(1 for x in c if x % 2) >= 2:
                return c


out = [str(t)]
for m in sizes:
    md = mode
    if md == "mix":
        md = rng.choice(["yes", "no"])
    if md == "yes":
        c = make_yes(m)
    elif md == "no":
        c = make_no(m)
    elif md == "bigodd":
        c = make_yes(m, bigodd=True)
    elif md == "wide":
        c = make_yes(m, wide=True)
    elif md == "single":
        c = [0] * 26
        c[rng.randrange(26)] = m
    else:
        c = spread_fast(m, letters_for(m))
    assert sum(c) == m
    out.append(" ".join(map(str, c)))
print("\n".join(out))
