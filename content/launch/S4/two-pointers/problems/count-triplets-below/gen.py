# Args: seed n vmode xmode. Prints one test: "n x", then the n times t[1..n].
# n = 4000 times of up to 10 digits is about 44 KB, so every stated limit fits in one test.
# vmode (the times):
#   small - random in 1..20: many equal times
#   mid   - random in 1..1000
#   full  - random in 1..10^9
#   big   - random in 10^9 - 1000..10^9: every sum of 2 passes 2^31 - 1
#   equal - every time is the same random value
#   two   - every time is one of 2 random values
# xmode (the limit x):
#   hit   - x is the total of 3 random questions, so some tests take exactly x
#   mid   - x is random between the smallest and the largest possible total
#   max   - x = 3 * 10^9: every test fits
#   one   - x = 1: no test fits
#   low   - x is the total of the 3 smallest times: no test fits, but some take exactly x
#   high  - x is the total of the 3 largest times: every test but the slowest ones fits
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "mid"
xmode = args[3] if len(args) > 3 else "hit"
rng = random.Random(seed)
V = 10**9

if vmode == "small":
    t = [rng.randint(1, 20) for _ in range(n)]
elif vmode == "mid":
    t = [rng.randint(1, 1000) for _ in range(n)]
elif vmode == "full":
    t = [rng.randint(1, V) for _ in range(n)]
elif vmode == "big":
    t = [rng.randint(V - 1000, V) for _ in range(n)]
elif vmode == "equal":
    t = [rng.randint(1, V)] * n
elif vmode == "two":
    p, q = rng.randint(1, 1000), rng.randint(1, 1000)
    t = [rng.choice((p, q)) for _ in range(n)]
else:
    raise SystemExit("unknown vmode " + vmode)

s = sorted(t)
if xmode == "hit":
    x = sum(rng.sample(t, 3)) if n >= 3 else sum(t) + 1
elif xmode == "mid":
    lo = sum(s[:3]) if n >= 3 else 1
    hi = sum(s[-3:]) if n >= 3 else 3
    x = rng.randint(lo, hi)
elif xmode == "max":
    x = 3 * V
elif xmode == "one":
    x = 1
elif xmode == "low":
    x = sum(s[:3])
elif xmode == "high":
    x = sum(s[-3:])
else:
    raise SystemExit("unknown xmode " + xmode)
x = max(1, min(3 * V, x))

sys.stdout.write(f"{n} {x}\n" + " ".join(map(str, t)) + "\n")
