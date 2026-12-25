# Args: seed n vmode tmode. Prints one test: "n t", then the n packet weights.
# n = 1000 weights of up to 10 digits is about 11 KB, so every stated limit fits in one test.
# vmode (the weights):
#   small - random in 1..10: many equal weights
#   mid   - random in 1..1000
#   full  - random in 1..10^9
#   big   - random in 10^9 - 50..10^9: every pair sum passes 2^31 - 1
#   equal - every weight is the same random value
#   two   - every weight is one of 2 random values in 1..100
#   steps - 1, 2, ..., n in random order: all different, many sums in the middle
# tmode (the target t):
#   hit   - the total of 4 random packets
#   rand  - random between the smallest and the largest possible total
#   exact4 - 4 times the most common weight (with equal: every set of 4 counts)
#   none  - the total of the 4 smallest weights minus 1 (no set, when that is at least 1)
#   reuse  - 2 * (w[a] + w[b]) for 2 packets a, b: a solution that uses a packet twice counts a set
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "mid"
tmode = args[3] if len(args) > 3 else "hit"
rng = random.Random(seed)
V = 10**9

if vmode == "small":
    w = [rng.randint(1, 10) for _ in range(n)]
elif vmode == "mid":
    w = [rng.randint(1, 1000) for _ in range(n)]
elif vmode == "full":
    w = [rng.randint(1, V) for _ in range(n)]
elif vmode == "big":
    w = [rng.randint(V - 50, V) for _ in range(n)]
elif vmode == "equal":
    w = [rng.randint(1, V)] * n
elif vmode == "two":
    p, q = rng.randint(1, 100), rng.randint(1, 100)
    w = [rng.choice((p, q)) for _ in range(n)]
elif vmode == "steps":
    w = list(range(1, n + 1))
    rng.shuffle(w)
else:
    raise SystemExit("unknown vmode " + vmode)

s = sorted(w)
if tmode == "hit":
    t = sum(rng.sample(w, 4)) if n >= 4 else sum(w) + 1
elif tmode == "rand":
    lo = sum(s[:4]) if n >= 4 else 1
    hi = sum(s[-4:]) if n >= 4 else 4
    t = rng.randint(lo, hi)
elif tmode == "exact4":
    t = 4 * max(set(w), key=w.count)
elif tmode == "none":
    t = sum(s[:4]) - 1 if n >= 4 else 1
elif tmode == "reuse":
    a, b = rng.sample(w, 2)
    t = 2 * (a + b)
else:
    raise SystemExit("unknown tmode " + tmode)
t = max(1, min(4 * V, t))

sys.stdout.write(f"{n} {t}\n" + " ".join(map(str, w)) + "\n")
