# Args: seed t n lo hi [mode]. Prints one test with t days of n codes each.
# Modes: random (default), varied (each day has 1..n codes), overlap (every day uses the same small pool,
#        so counts left over from earlier days change the answer), ties (each day has two codes that share
#        the top count).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
lines = [str(t)]
pool = [rng.randint(lo, hi) for _ in range(6)]
for _ in range(t):
    if mode == "varied":
        a = [rng.randint(lo, hi) for _ in range(rng.randint(1, n))]
    elif mode == "overlap":
        a = [rng.choice(pool) for _ in range(n)]
    elif mode == "ties":
        x, y = sorted(rng.sample(range(lo, hi + 1), 2))
        k = max(1, n // 4)
        rest = [v for v in (rng.randint(lo, hi) for _ in range(n - 2 * k)) if v != x and v != y]
        rest = [v for v in rest if rest.count(v) < k]
        a = [y] * k + [x] * k + rest
        rng.shuffle(a)
    else:
        a = [rng.randint(lo, hi) for _ in range(n)]
    lines.append(str(len(a)))
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
