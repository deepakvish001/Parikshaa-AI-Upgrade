# Args: seed n maxf lo hi [mode]. Prints one test: n days with footfall 1..maxf, and the band lo..hi.
# mode: random (default), equal (all the same value), few (values 1..3), inc, dec, blocks (runs of equal values),
#       near (values close to the band, many equal to lo or hi), spikes (mostly small, a few huge days),
#       mid (random values below maxf and one day of footfall maxf in the middle: it owns about n^2 / 4 stretches).
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxf, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3]), int(args[4])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

if mode == "equal":
    f = [rng.randint(lo, hi)] * n
elif mode == "few":
    f = [rng.randint(1, min(3, maxf)) for _ in range(n)]
elif mode == "inc":
    f = sorted(rng.randint(1, maxf) for _ in range(n))
elif mode == "dec":
    f = sorted((rng.randint(1, maxf) for _ in range(n)), reverse=True)
elif mode == "blocks":
    f = []
    while len(f) < n:
        f += [rng.randint(1, maxf)] * rng.randint(1, 40)
    f = f[:n]
elif mode == "near":
    pool = [max(1, lo - 1), lo, hi, min(maxf, hi + 1)]
    f = [rng.choice(pool) for _ in range(n)]
elif mode == "spikes":
    f = [rng.randint(1, max(1, lo)) if rng.random() < 0.97 else maxf for _ in range(n)]
elif mode == "mid":
    f = [rng.randint(1, max(1, maxf - 1)) for _ in range(n)]
    f[n // 2] = maxf
else:
    f = [rng.randint(1, maxf) for _ in range(n)]
print(n, lo, hi)
print(" ".join(map(str, f)))
