# Args: seed t lo hi [mode]. Prints one test: t passwords, each of length lo..hi.
# Each of the groups capital / small / digit / special (!@#$%^&*) is put in with some chance; the
# "other" symbols - _ . that do not count as special are sometimes mixed in.
# Modes: random (default), strong (every group is in), missing (one to three groups are left out),
#        other (no special, but - _ . appear often).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
POOLS = {"U": "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "L": "abcdefghijklmnopqrstuvwxyz", "D": "0123456789", "S": "!@#$%^&*"}
OTHER = "-_."
lines = [str(t)]
for _ in range(t):
    n = rng.randint(lo, hi)
    if mode == "strong":
        groups = ["U", "L", "D", "S"]
    elif mode == "missing":
        groups = ["U", "L", "D", "S"]
        for _ in range(rng.randint(1, 3)):
            groups.remove(rng.choice(groups))
    elif mode == "other":
        groups = [g for g in ["U", "L", "D"] if rng.random() < 0.85] or ["L"]
    else:
        groups = [g for g in ["U", "L", "D", "S"] if rng.random() < 0.8] or ["L"]
    pool = "".join(POOLS[g] for g in groups)
    use_other = mode == "other" or rng.random() < 0.3
    if use_other:
        pool += OTHER
    w = [rng.choice(pool) for _ in range(n)]
    must = [rng.choice(POOLS[g]) for g in groups] + ([rng.choice(OTHER)] if mode == "other" else [])
    rng.shuffle(must)
    spots = rng.sample(range(n), min(n, len(must)))
    for pos, ch in zip(spots, must):
        w[pos] = ch
    lines.append("".join(w))
print("\n".join(lines))
