# Args: seed t nlo nhi plo phi [mode]. Prints one test file: t tests, n in nlo..nhi, prices in plo..phi.
# The sum of 2^n over the file is kept at most 2^21 (a drawn n is lowered until it fits).
# Window modes: random (default, L <= R inside 0..sum), zero (L = 0), exact (L and R are totals of
# real picks, so both ends are hit), point (L = R = the total of a real pick), all (L = 0, R = sum),
# big (L and R above 2^31, R the total of a real pick), none (R below the cheapest lot),
# mix (a different mode for each test).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi, plo, phi = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
CAP = 2**21
MODES = ["random", "zero", "exact", "point", "all", "big", "none"]


def pick_total(prices):
    chosen = [p for p in prices if rng.random() < 0.5]
    return sum(chosen) if chosen else prices[0]


lines = [str(t)]
work = 0
for q in range(t):
    left = t - q - 1
    n = rng.randint(nlo, nhi)
    while work + 2**n + 2 * left > CAP:
        n -= 1
    work += 2**n
    prices = [rng.randint(plo, phi) for _ in range(n)]
    s = sum(prices)
    m = rng.choice(MODES) if mode == "mix" else mode
    if m == "big" and s <= 2**31:
        m = "exact"
    if m == "zero":
        low, high = 0, rng.randint(0, s)
    elif m == "exact":
        a, b = pick_total(prices), pick_total(prices)
        low, high = min(a, b), max(a, b)
    elif m == "point":
        low = high = pick_total(prices)
    elif m == "all":
        low, high = 0, s
    elif m == "big":
        for _ in range(100):
            high = pick_total(prices)
            if high > 2**31:
                break
        low = rng.randint(2**31, max(2**31, high))
        if low > high:
            low, high = high, high
    elif m == "none":
        low, high = 0, min(prices) - 1
    else:
        a, b = rng.randint(0, s), rng.randint(0, s)
        low, high = min(a, b), max(a, b)
    assert 0 <= low <= high <= 2 * 10**10
    lines.append(f"{n} {low} {high}")
    lines.append(" ".join(map(str, prices)))
print("\n".join(lines))
