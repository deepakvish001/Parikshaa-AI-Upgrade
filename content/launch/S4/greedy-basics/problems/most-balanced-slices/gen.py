# Args: seed n mode [k]. Prints one test: n (even), then a tape of n letters L and R with
# n / 2 of each. The full limit n = 2 * 10^5 fits easily (about 200 KB in, at most 400 KB out).
# Modes:
#   random  - n / 2 L and n / 2 R in a random order (few cuts)
#   blocks  - random balanced blocks of length 2..2k glued together (many cuts)
#   alt     - LRLR...: every 2 letters are a piece (the most pieces, the longest output)
#   ralt    - RLRL...: the same, but every piece starts with R
#   deep    - L...LR...R: only the whole tape balances (1 piece)
#   rdeep   - R...RL...L
#   runtrap - blocks LLRLRR / RRLRLL / LRRL glued together: run counting and "cut only on R" fail
#   signs   - blocks of length 2..2k that each start with L or with R at random, never 0 inside
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
k = int(args[3]) if len(args) > 3 else 4
rng = random.Random(seed)
assert n % 2 == 0 and n >= 2


def shuffled(m):
    t = ["L"] * m + ["R"] * m
    rng.shuffle(t)
    return "".join(t)


def prime(m):
    # A piece of 2m letters whose balance is 0 only at its end: L + (a walk that never dips) + R.
    inner = []
    bal = 0
    left = m - 1
    for pos in range(2 * m - 2):
        rest = 2 * m - 2 - pos
        if bal == 0 or (left > 0 and rng.random() < 0.5 and bal + 1 <= rest - 1):
            if left > 0:
                inner.append("L"); bal += 1; left -= 1
                continue
        inner.append("R"); bal -= 1
    p = "L" + "".join(inner) + "R"
    if rng.random() < 0.5:
        p = p.translate(str.maketrans("LR", "RL"))
    return p


def glue(make):
    out, used = [], 0
    while used < n:
        m = min(rng.randint(1, k), (n - used) // 2)
        piece = make(m)
        out.append(piece)
        used += len(piece)
    return "".join(out)


if mode == "blocks":
    s = glue(shuffled)
elif mode == "alt":
    s = "LR" * (n // 2)
elif mode == "ralt":
    s = "RL" * (n // 2)
elif mode == "deep":
    s = "L" * (n // 2) + "R" * (n // 2)
elif mode == "rdeep":
    s = "R" * (n // 2) + "L" * (n // 2)
elif mode == "runtrap":
    pool = ["LLRLRR", "RRLRLL", "LRRL", "RLLR", "LR", "RL"]
    out, used = [], 0
    while used < n:
        opts = [p for p in pool if len(p) <= n - used]
        p = rng.choice(opts)
        out.append(p)
        used += len(p)
    s = "".join(out)
elif mode == "signs":
    s = glue(prime)
else:
    s = shuffled(n // 2)
print(n)
print(s)
