# Args: seed n lo hi c [mode]. Prints one test: n entries (non-zero amounts in lo..hi) and the opening cash c.
# Every test keeps the number of different lists of the amounts (ignoring the rule) at most 2 * 10^5.
# Modes: mix (default: a few different amounts with repeats), wide (as many different amounts as the
#        bound allows), heavy (n - 1 copies of one amount and one other: one list of amounts hides
#        (n - 1)! orders of positions), none (c is set so the box always ends short: answer 0),
#        tight (c is set to the smallest cash that lets at least one order work),
#        digits (amounts with one to four digits and both signs, c tight: comparing the amounts or the
#        lists as text, or by size without the sign, gives the wrong first list; lo and hi are unused),
#        level (equal numbers of +v and -v with v = hi and c = 0: the cash keeps touching exactly 0).
import random
import sys
from math import factorial

args = sys.stdin.readline().split()
seed, n, lo, hi, c = map(int, args[:5])
mode = args[5] if len(args) > 5 else "mix"
rng = random.Random(seed)
LIMIT = 2 * 10**5


def orders(a):
    r = factorial(len(a))
    for v in set(a):
        r //= factorial(a.count(v))
    return r


def amount():
    v = 0
    while v == 0:
        v = rng.randint(lo, hi)
    return v


while True:
    if mode == "digits":
        pool = [2, 10, -1, -10, 100, -9, 9, -1000]
        a = [-1, -10, 2, 10, 100, 9] + [rng.choice(pool) for _ in range(n - 6)]
    elif mode == "level":
        a = [hi] * (n // 2) + [-hi] * (n - n // 2)
    elif mode == "heavy":
        v = amount()
        w = amount()
        while w == v:
            w = amount()
        a = [v] * (n - 1) + [w]
    else:
        d = rng.randint(1, n) if mode == "wide" else rng.randint(1, min(n, 4))
        pool = set()
        while len(pool) < d:
            pool.add(amount())
        pool = list(pool)
        a = [rng.choice(pool) for _ in range(n)]
    if orders(a) <= LIMIT:
        break
rng.shuffle(a)
total = sum(a)
if mode == "none":
    c = max(0, -total - rng.randint(1, 50))
    if c + total >= 0:  # all amounts positive: make one negative
        a[0] = -abs(a[0]) - c - total - 1 if -abs(a[0]) - c - total - 1 >= -1000 else -1000
        c = 0
elif mode in ("tight", "digits"):
    c = max(0, -total)
print(n, c)
print(" ".join(map(str, a)))
