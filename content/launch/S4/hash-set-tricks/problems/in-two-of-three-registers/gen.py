# Args: seed n V mode. Prints one test: 3 registers, each as a line "k" and a line of k ids.
# Size note: the stated limits are up to 10^5 ids per register and ids up to 10^9, but 3 * 10^5 ids
# of 11 bytes each are far over the 900 KB input cap. So the largest tests use 5-digit ids
# (V = 99999) with about 5 * 10^4 ids per register, and the tests with ids near 10^9 stop at
# about 2.5 * 10^4 ids per register.
# n is the size of each register (about n for the mask modes). Every id is in 1..V.
# mode:
#   rand     - each register: n ids uniform in 1..V (small V gives overlaps and repeats)
#   mask     - about n different ids, each put in a random non-empty set of registers
#              (1 of the 7 choices), then about 10% extra copies inside each register, shuffled
#   same     - 1 list of n different ids, and all 3 registers are shuffles of it (answer = all)
#   disjoint - register 1 from the low third of 1..V, register 2 from the middle, 3 from the top:
#              no id is shared, answer 0
#   ac       - ids shared only by registers 1 and 3, plus repeats of ids that are only in 1 register
#   dup      - register 1 repeats a few ids many times; registers 2 and 3 are random and avoid them
#   top      - like mask, but every id is close to V (large ids)
import random
import sys

args = sys.stdin.readline().split()
seed, n, V = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)


def distinct(m, lo, hi):
    m = min(m, hi - lo + 1)
    return rng.sample(range(lo, hi + 1), m)


def with_masks(ids, masks, extra=0.1):
    regs = [[], [], []]
    for x, m in zip(ids, masks):
        for r in range(3):
            if m >> r & 1:
                regs[r].append(x)
    for r in range(3):
        if regs[r]:
            regs[r] += [rng.choice(regs[r]) for _ in range(int(len(regs[r]) * extra))]
        rng.shuffle(regs[r])
    return regs


if mode == "rand":
    regs = [[rng.randint(1, V) for _ in range(n)] for _ in range(3)]
elif mode in ("mask", "top"):
    lo = 1 if mode == "mask" else max(1, V - 4 * n)
    ids = distinct(n * 7 // 4, lo, V)
    regs = with_masks(ids, [rng.randint(1, 7) for _ in ids])
elif mode == "same":
    base = distinct(n, 1, V)
    regs = [rng.sample(base, len(base)) for _ in range(3)]
elif mode == "disjoint":
    t = V // 3
    regs = [[rng.randint(1, t) for _ in range(n)], [rng.randint(t + 1, 2 * t) for _ in range(n)],
            [rng.randint(2 * t + 1, V) for _ in range(n)]]
elif mode == "ac":
    ids = distinct(n * 2, 1, V)
    masks = [5 if i % 2 == 0 else rng.choice([1, 2, 4]) for i in range(len(ids))]
    regs = with_masks(ids, masks, extra=0.3)
elif mode == "dup":
    bad = distinct(max(1, n // 20), 1, V)
    badset = set(bad)
    regs = [[rng.choice(bad) for _ in range(n)]]
    for _ in range(2):
        reg = []
        while len(reg) < n:
            x = rng.randint(1, V)
            if x not in badset:
                reg.append(x)
        regs.append(reg)
else:
    raise SystemExit("unknown mode " + mode)

for r in range(3):
    if not regs[r]:
        regs[r] = [rng.randint(1, V)]
lines = []
for reg in regs:
    lines.append(str(len(reg)))
    lines.append(" ".join(map(str, reg)))
sys.stdout.write("\n".join(lines) + "\n")
