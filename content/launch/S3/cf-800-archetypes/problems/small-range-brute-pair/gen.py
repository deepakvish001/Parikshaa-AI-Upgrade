# Args: seed t mode. Prints one input: t, then t lines "x p" (1 <= x, p <= 10^9).
# Modes:
#   small   - a mix of every kind below, with small numbers (the brute checks these)
#   yes     - a real plot: 1 <= a <= b <= 100, x = a * b, p = 2 * (a + b)
#   odd     - a real plot with p + 1: odd perimeter, answer -1
#   outside - a = 1..100 but b from 101 up: x = a * b, p = 2 * (a + b), answer -1
#   nonsq   - p even and p^2 / 4 >= 4x, but no whole sides: answer -1
#   big     - p even and close to 10^9 (a search up to p / 2 is very slow)
#   random  - x and p anywhere up to 10^9
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)


def plot():
    a, b = rng.randint(1, 100), rng.randint(1, 100)
    return min(a, b), max(a, b)


def solvable(x, p):
    if p % 2:
        return False
    q = p // 2
    return any(a * (q - a) == x for a in range(1, 101) if a <= q - a <= 100)


def one(kind):
    if kind == "yes":
        a, b = plot()
        return a * b, 2 * (a + b)
    if kind == "odd":
        a, b = plot()
        return a * b, 2 * (a + b) + rng.choice((1, -1)) if a + b > 1 else 2 * (a + b) + 1
    if kind == "outside":
        a = rng.randint(1, 100)
        b = rng.randint(101, 10**6 if rng.random() < 0.5 else 300)
        return a * b, 2 * (a + b)
    if kind == "nonsq":
        while True:
            q = rng.randint(2, 200)
            x = rng.randint(1, q * q // 4)
            if not solvable(x, 2 * q):
                return x, 2 * q
    if kind == "big":
        return rng.randint(1, 10**9), 2 * rng.randint(4 * 10**8, 5 * 10**8)
    return rng.randint(1, 10**9), rng.randint(1, 10**9)


rows = []
for _ in range(t):
    kind = rng.choice(("yes", "yes", "odd", "outside", "nonsq", "random")) if mode == "small" else mode
    x, p = one(kind)
    rows.append(f"{x} {p}")
print("\n".join([str(len(rows))] + rows))
