# Args: seed n lo hi [mode] [p]. Prints one test.
# Modes: random (default), same (every song equal), distinct (n different songs),
#        late (p different songs, then one of them again, then random songs),
#        noadj (like late, but no two neighbours are ever equal, so only a far repeat ends the prefix).
# For late and noadj, p is the answer; if p is not given it is random.
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    a = [rng.randint(lo, hi)] * n
elif mode == "distinct":
    a = rng.sample(range(lo, hi + 1), n)
elif mode in ("late", "noadj"):
    p = int(args[5]) if len(args) > 5 else rng.randint(1, max(1, n - 1))
    p = max(1, min(p, n - 1))
    a = rng.sample(range(lo, hi + 1), p)
    if mode == "noadj" and p >= 2:
        a.append(rng.choice(a[:-1]))
    else:
        a.append(rng.choice(a))
    while len(a) < n:
        v = rng.randint(lo, hi)
        if mode == "noadj" and v == a[-1]:
            continue
        a.append(v)
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(len(a))
print(" ".join(map(str, a)))
