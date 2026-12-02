# Args: seed n q wmode cmode. Prints one test: "n q", n lines "w t" (dish 0 first), then q capacities, 1 per line.
# Size note: every stated limit fits in 1 test: 5 * 10^4 capacities of up to 11 digits are about 600 KB.
# wmode (the dishes):
#   rand    - w and t random in 1..10^9
#   small   - w and t random in 1..20 (many packs share a weight)
#   max     - every w and every t is 10^9 (the largest totals: 2 * 10^10 for 20 dishes)
#   inverse - heavy dishes taste little: t = 10^9 + 1 - w (the heaviest pack that fits is rarely the best)
#   tie     - w is 1 of 3 values, t random in 1..10^9 (equal weights with different tastes)
#   pow     - w = 2^i * 10^3 for dish i, so every pack has its own weight; t random
# cmode (the capacities):
#   rand    - random in 0..(sum of all w) + 10
#   exact   - the weight of a random pack (catches a strict < instead of <=)
#   minus   - the weight of a random non-empty pack minus 1
#   zero    - 0 (only the empty pack fits)
#   all     - between the sum of all w and 2 * 10^10 (everything fits)
#   mix     - a mix of all of the above
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
wmode = args[3] if len(args) > 3 else "rand"
cmode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
V = 10**9
CMAX = 2 * 10**10

if wmode == "rand":
    dishes = [(rng.randint(1, V), rng.randint(1, V)) for _ in range(n)]
elif wmode == "small":
    dishes = [(rng.randint(1, 20), rng.randint(1, 20)) for _ in range(n)]
elif wmode == "max":
    dishes = [(V, V) for _ in range(n)]
elif wmode == "inverse":
    dishes = []
    for _ in range(n):
        w = rng.randint(1, V)
        dishes.append((w, V + 1 - w))
elif wmode == "tie":
    vals = [rng.randint(1, V // 20) for _ in range(3)]
    dishes = [(rng.choice(vals), rng.randint(1, V)) for _ in range(n)]
elif wmode == "pow":
    dishes = [((1 << i) * 1000, rng.randint(1, V)) for i in range(n)]
else:
    raise SystemExit("unknown wmode " + wmode)

total = sum(w for w, _ in dishes)


def pack_weight(nonempty):
    while True:
        s = 0
        took = False
        for w, _ in dishes:
            if rng.random() < 0.5:
                s += w
                took = True
        if took or not nonempty:
            return s


def cap(mode):
    if mode == "mix":
        mode = rng.choice(["rand", "exact", "minus", "zero", "all"])
    if mode == "rand":
        return rng.randint(0, total + 10)
    if mode == "exact":
        return pack_weight(False)
    if mode == "minus":
        return pack_weight(True) - 1
    if mode == "zero":
        return 0
    if mode == "all":
        return rng.randint(total, CMAX)
    raise SystemExit("unknown cmode " + mode)


lines = [f"{n} {q}"] + [f"{w} {t}" for w, t in dishes] + [str(cap(cmode)) for _ in range(q)]
sys.stdout.write("\n".join(lines) + "\n")
