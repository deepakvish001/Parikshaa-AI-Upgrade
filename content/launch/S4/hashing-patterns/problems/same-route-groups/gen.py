# Args: seed n maxk vmax mode. Prints one test: n, then n lines "k s_1 ... s_k" (the stop codes of
# 1 commuter).
# Size note: the stated limits are n <= 10^5, the total of all k <= 10^5 and stop codes up to 10^6.
# 10^5 stop codes of 7 digits plus the k of every line would pass the 900 KB input cap when every
# line is short, so the tests with n near 10^5 use codes below 10^4 (vmax), and the tests with
# 7-digit codes have fewer commuters.
# mode:
#   rand     - k random in 1..maxk, codes random in 1..vmax (mostly different sets)
#   pool     - k random in 1..maxk, codes from 1..vmax with vmax small: many equal sets
#   perm     - about sqrt(n) base sets; every commuter takes one, shuffles it and repeats some stops
#   repeats  - base sets of 1..3 stops; every commuter writes each stop 1..4 times (catches keeping repeats)
#   glue     - sets like {1, 23} and {123}, {4, 56} and {45, 6}: glued without a separator they look
#              equal (catches a key with no separator)
#   sub      - base sets and the same sets with 1 stop dropped (a subset is a different set)
#   same     - every commuter has the same set, shuffled, with repeats
#   full     - every commuter writes exactly maxk codes, random in 1..vmax
#   distinct - commuter t has the single stop t (every set differs)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxk, vmax = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
TOTAL = 10**5


def base_set(size):
    size = max(1, min(size, vmax))
    return rng.sample(range(1, vmax + 1), size)


def write_out(lists):
    used = 0
    rows = []
    for lst in lists:
        if used + len(lst) > TOTAL:
            break
        used += len(lst)
        rows.append(lst)
    lines = [str(len(rows))] + [" ".join(map(str, [len(r)] + r)) for r in rows]
    sys.stdout.write("\n".join(lines) + "\n")


def with_repeats(s, extra):
    lst = list(s)
    for _ in range(extra):
        lst.append(rng.choice(s))
    rng.shuffle(lst)
    return lst


lists = []
if mode in ("rand", "pool"):
    for _ in range(n):
        k = rng.randint(1, maxk)
        lists.append([rng.randint(1, vmax) for _ in range(k)])
elif mode == "perm":
    g = max(1, int(n ** 0.5))
    bases = [base_set(rng.randint(1, maxk)) for _ in range(g)]
    for _ in range(n):
        b = rng.choice(bases)
        lists.append(with_repeats(b, rng.randint(0, 2)))
elif mode == "repeats":
    g = max(1, int(n ** 0.5))
    bases = [base_set(rng.randint(1, 3)) for _ in range(g)]
    for _ in range(n):
        b = rng.choice(bases)
        lst = []
        for s in b:
            lst += [s] * rng.randint(1, 4)
        rng.shuffle(lst)
        lists.append(lst)
elif mode == "glue":
    while len(lists) < n:
        x = rng.randint(12, vmax)
        sx = str(x)
        cut = rng.randint(1, len(sx) - 1)
        p, s = sx[:cut], sx[cut:]
        if s[0] == "0" or int(p) >= int(s):
            lists.append([x])
            continue
        lists.append([int(s), int(p)] if rng.random() < 0.5 else [int(p), int(s)])
        if len(lists) < n:
            lists.append([x] * rng.randint(1, 2))
elif mode == "sub":
    g = max(1, int(n ** 0.5))
    bases = [base_set(rng.randint(2, max(2, maxk))) for _ in range(g)]
    for _ in range(n):
        b = list(rng.choice(bases))
        if len(b) > 1 and rng.random() < 0.5:
            b.pop(rng.randrange(len(b)))
        lists.append(with_repeats(b, rng.randint(0, 1)))
elif mode == "same":
    b = base_set(maxk)
    for _ in range(n):
        lists.append(with_repeats(b, rng.randint(0, 1) if len(b) > 1 else 0))
elif mode == "full":
    for _ in range(n):
        lists.append([rng.randint(1, vmax) for _ in range(maxk)])
elif mode == "distinct":
    lists = [[t] for t in range(1, n + 1)]
else:
    raise SystemExit("unknown mode " + mode)

rng.shuffle(lists)
write_out(lists)
