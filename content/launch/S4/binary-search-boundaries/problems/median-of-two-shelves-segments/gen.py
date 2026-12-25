# Args: seed n m q vmode V [qmode]. Prints one test: "n m q", shelf A, shelf B, then q lines "l1 r1 l2 r2".
# Size note: the stated limits are n, m, q <= 10^5 and prices up to 10^9. 2 * 10^5 prices of 10 digits plus
# 10^5 queries do not fit in 1 test under 900 KB, so the tests that reach n = m = 10^5 use short prices (V <= 99)
# and fewer queries, the test that reaches q = 10^5 uses tiny shelves, and the large tests for the slow idea use
# prices below 10^4 (5 bytes each) with about 2 * 10^4 queries.
# vmode (how the 2 shelves are filled; every shelf is sorted at the end):
#   rand   - every price random in 1..V
#   dup    - prices from only 3 values near V / 2, so the middle price has many copies on both shelves
#   apart  - every price of A is below every price of B (A in 1..V, B in V+1..2V)
#   aboveA - every price of B is below every price of A
#   weave  - A gets odd prices, B even prices, both random in 1..V
#   same   - every price on both shelves equal to V
#   steps  - long runs of equal prices on each shelf
# qmode (how the stretches are chosen):
#   rand   - random stretches; each one is empty with chance 1/8 (but never both)
#   big    - both stretches cover at least half of their shelf (slow for copy-and-sort)
#   full   - the whole of both shelves, or the whole of 1 shelf and nothing of the other
#   one    - 1 packet from 1 shelf, 0 or 1 from the other
#   emptyA - the A stretch is always empty
#   emptyB - the B stretch is always empty
#   even   - random stretches whose total count is even (the lower middle matters)
#   late   - both stretches lie in the second half of their shelf (a search that forgets l1 or l2 fails)
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, q = int(args[0]), int(args[1]), int(args[2]), int(args[3])
vmode = args[4] if len(args) > 4 else "rand"
V = int(args[5]) if len(args) > 5 else 10**9
qmode = args[6] if len(args) > 6 else "rand"
rng = random.Random(seed)


def fill(cnt, lo, hi):
    return sorted(rng.randint(lo, hi) for _ in range(cnt))


if vmode == "rand":
    A, B = fill(n, 1, V), fill(m, 1, V)
elif vmode == "dup":
    mid = max(2, V // 2)
    pool = [mid - 1, mid, mid + 1]
    A = sorted(rng.choice(pool) for _ in range(n))
    B = sorted(rng.choice(pool) for _ in range(m))
elif vmode == "apart":
    A, B = fill(n, 1, V), fill(m, V + 1, 2 * V)
elif vmode == "aboveA":
    A, B = fill(n, V + 1, 2 * V), fill(m, 1, V)
elif vmode == "weave":
    A = sorted(2 * rng.randint(0, (V - 1) // 2) + 1 for _ in range(n))
    B = sorted(2 * rng.randint(1, max(1, V // 2)) for _ in range(m))
elif vmode == "same":
    A, B = [V] * n, [V] * m
elif vmode == "steps":
    def runs(cnt):
        out, v = [], rng.randint(1, max(1, V // 10))
        while len(out) < cnt:
            out.extend([v] * rng.randint(1, max(1, cnt // 5)))
            v = min(V, v + rng.randint(0, max(1, V // 10)))
        return sorted(out[:cnt])
    A, B = runs(n), runs(m)
else:
    raise SystemExit("unknown vmode " + vmode)


def stretch(size, kind):
    # returns (l, r), 1-based; l = r + 1 means empty
    if kind == "empty":
        l = rng.randint(1, size + 1)
        return l, l - 1
    if kind == "late":
        l = rng.randint(size // 2 + 1, size)
        return l, rng.randint(l, size)
    if kind == "big":
        length = rng.randint((size + 1) // 2, size)
    elif kind == "one":
        length = 1
    else:
        length = rng.randint(1, size)
    l = rng.randint(1, size - length + 1)
    return l, l + length - 1


lines = []
for _ in range(q):
    if qmode == "rand" or qmode == "even":
        while True:
            ka = "empty" if rng.randint(1, 8) == 1 else "rand"
            kb = "empty" if rng.randint(1, 8) == 1 and ka != "empty" else "rand"
            l1, r1 = stretch(n, ka)
            l2, r2 = stretch(m, kb)
            if qmode == "rand" or (r1 - l1 + 1 + r2 - l2 + 1) % 2 == 0:
                break
    elif qmode == "big":
        l1, r1 = stretch(n, "big")
        l2, r2 = stretch(m, "big")
    elif qmode == "full":
        c = rng.randint(1, 3)
        l1, r1 = (1, n) if c != 3 else stretch(n, "empty")
        l2, r2 = (1, m) if c != 2 else stretch(m, "empty")
    elif qmode == "one":
        if rng.randint(0, 1):
            l1, r1 = stretch(n, "one")
            l2, r2 = stretch(m, rng.choice(["one", "empty"]))
        else:
            l2, r2 = stretch(m, "one")
            l1, r1 = stretch(n, rng.choice(["one", "empty"]))
    elif qmode == "late":
        l1, r1 = stretch(n, "late")
        l2, r2 = stretch(m, "late")
    elif qmode == "emptyA":
        l1, r1 = stretch(n, "empty")
        l2, r2 = stretch(m, "rand")
    elif qmode == "emptyB":
        l1, r1 = stretch(n, "rand")
        l2, r2 = stretch(m, "empty")
    else:
        raise SystemExit("unknown qmode " + qmode)
    lines.append(f"{l1} {r1} {l2} {r2}")

sys.stdout.write(f"{n} {m} {q}\n" + " ".join(map(str, A)) + "\n" + " ".join(map(str, B)) + "\n"
                 + "\n".join(lines) + "\n")
