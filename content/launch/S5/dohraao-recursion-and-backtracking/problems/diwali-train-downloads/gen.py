# Args: seed n smin smax fmax cap_pct need_pct [mode].
# Sizes are uniform in smin..smax, fun values in 0..fmax.
# The data pack is cap_pct percent of the total size (at least 1, at most 2 * 10^10);
# the fun needed is need_pct percent of the total fun.
# Mode "exact": the data pack is the exact size of a random set (so some sets fill it exactly),
# and the fun needed is the exact fun of a random set.
import random
import sys

args = sys.stdin.readline().split()
seed, n, smin, smax, fmax, cap_pct, need_pct = map(int, args[:7])
mode = args[7] if len(args) > 7 else "random"
rng = random.Random(seed)
s = [rng.randint(smin, smax) for _ in range(n)]
f = [rng.randint(0, fmax) for _ in range(n)]
if mode == "exact":
    pick = [i for i in range(n) if rng.random() < cap_pct / 100]
    cap = max(1, sum(s[i] for i in pick))
    pick = [i for i in range(n) if rng.random() < need_pct / 100]
    need = sum(f[i] for i in pick)
else:
    cap = max(1, sum(s) * cap_pct // 100)
    need = sum(f) * need_pct // 100
cap = min(cap, 2 * 10**10)
print(n, cap, need)
print(" ".join(map(str, s)))
print(" ".join(map(str, f)))
