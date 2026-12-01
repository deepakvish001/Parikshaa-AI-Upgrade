# Args: seed n lo hi tmode vmode. Prints one test: "n T", then the n card numbers.
# Size note: the stated limits are n <= 2 * 10^5 and |a[i]| <= 10^9, but 2 * 10^5 numbers of 11
# bytes each are far over the 900 KB input cap. So the tests with n near 2 * 10^5 use short numbers
# (lo..hi about -500..999), and the tests with numbers near +-10^9 stop at about 7 * 10^4 cards.
# vmode (the card numbers, all in lo..hi):
#   uni    - uniform in lo..hi
#   few    - drawn from a small pool of about sqrt(n) numbers: many copies of each
#   comp   - pairs x and T - x (T must be lo + hi or a literal that keeps T - x in range), shuffled,
#            with extra copies: a lot of jodis and a lot of repeated jodis
#   ladder - the numbers lo, lo + 1, ..., lo + n - 1 once each and T = 2 lo + n - 1: every number has
#            a partner, so the answer is n // 2 (the largest answer for n); tmode is ignored
#   same   - every card is lo
# tmode (the target T):
#   pick   - the sum of 2 different random cards (so at least 1 jodi exists)
#   mid    - 2 times a random card (a jodi {x, x} is possible)
#   sum    - lo + hi
#   an integer - that exact T
import math
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3])
tmode = args[4] if len(args) > 4 else "pick"
vmode = args[5] if len(args) > 5 else "uni"
rng = random.Random(seed)


def fixed_t():
    if tmode == "sum":
        return lo + hi
    return int(tmode)


if vmode == "uni":
    a = [rng.randint(lo, hi) for _ in range(n)]
elif vmode == "few":
    pool = [rng.randint(lo, hi) for _ in range(max(2, int(math.isqrt(n))))]
    a = [rng.choice(pool) for _ in range(n)]
elif vmode == "comp":
    t = fixed_t()
    a = []
    while len(a) < n:
        x = rng.randint(max(lo, t - hi), min(hi, t - lo))
        a.append(x)
        if len(a) < n and rng.random() < 0.7:
            a.append(t - x)
        while len(a) < n and rng.random() < 0.3:
            a.append(rng.choice(a))
    rng.shuffle(a)
elif vmode == "ladder":
    a = list(range(lo, lo + n))
    rng.shuffle(a)
elif vmode == "same":
    a = [lo] * n
else:
    raise SystemExit("unknown vmode " + vmode)

if vmode == "ladder":
    t = 2 * lo + n - 1
elif tmode == "pick":
    i = rng.randrange(n)
    j = rng.randrange(n - 1)
    if j >= i:
        j += 1
    t = a[i] + a[j]
elif tmode == "mid":
    t = 2 * rng.choice(a)
elif vmode != "comp":
    t = fixed_t()

sys.stdout.write(f"{n} {t}\n" + " ".join(map(str, a)) + "\n")
