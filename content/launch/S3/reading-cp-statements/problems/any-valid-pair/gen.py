# Args: seed t n mode. Prints one input: t tests, each "n x" and n prices (mode "varied": 1..n).
# The caller keeps t * n <= 80000.
# Modes:
#   random - prices 1..10^9; half the tests take x from a real pair, half at random
#   small  - prices 1..20, x from 2 to 40: many answers, many -1
#   none   - every price even and x odd: no pair, the answer is -1
#   self   - a_1 is the unique largest price and x = 2 * a_1: only "1 1" would add up,
#            so the answer is -1
#   self2  - as self, but 1 real pair (a_1 + d, a_1 - d) is hidden later
#   dup    - x = 2 * v where v appears exactly twice
#   big    - prices near 10^9 and x near 2 * 10^9, more than an int holds
#   varied - every test has its own length from 1 to n, prices 1..30
import random
import sys

args = sys.stdin.readline().split()
seed, t, n = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
V = 10**9


def test(m):
    if mode == "small" or mode == "varied":
        hi = 20 if mode == "small" else 30
        a = [rng.randint(1, hi) for _ in range(m)]
        return rng.randint(2, 2 * hi), a
    if mode == "none":
        a = [2 * rng.randint(1, V // 2) for _ in range(m)]
        return 2 * rng.randint(1, V - 1) + 1, a
    if mode in ("self", "self2"):
        top = rng.randint(V // 2, V - 1000)
        a = [top] + [rng.randint(1, top - 1001) for _ in range(m - 1)]
        if mode == "self2" and m >= 3:
            d = rng.randint(1, 1000)
            i, j = rng.sample(range(1, m), 2)
            a[i], a[j] = top + d, top - d
        return 2 * top, a
    if mode == "dup":
        a = [2 * rng.randint(1, V // 2) for _ in range(m)]
        v = 2 * rng.randint(1, V // 2 - 1) + 1  # odd, so no even value pairs with it
        if m >= 2:
            i, j = rng.sample(range(m), 2)
            a[i] = a[j] = v
        return 2 * v, a
    if mode == "big":
        a = [rng.randint(V - 10**6, V) for _ in range(m)]
        if m >= 2 and rng.random() < 0.5:
            i, j = rng.sample(range(m), 2)
            return a[i] + a[j], a
        return rng.randint(2 * V - 10**6, 2 * V), a
    a = [rng.randint(1, V) for _ in range(m)]
    if m >= 2 and rng.random() < 0.5:
        i, j = rng.sample(range(m), 2)
        return a[i] + a[j], a
    return rng.randint(2, 2 * V), a


lines = [str(t)]
for _ in range(t):
    m = rng.randint(1, n) if mode == "varied" else n
    x, a = test(m)
    lines.append(f"{m} {x}")
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
