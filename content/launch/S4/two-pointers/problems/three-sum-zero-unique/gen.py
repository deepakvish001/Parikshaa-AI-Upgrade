# Args: seed n vmode R. Prints one test: n, then the n daily changes.
# The statement promises at most 3 * 10^4 triplets in the answer (so the output stays under
# 900 KB); every mode below keeps to it, and the generator stops with an error if a test breaks it.
# vmode (the changes):
#   wide  - random in -R..R (R up to 10^5): mostly different values
#   dup   - random in -R..R with R small: every value repeats many times
#   pos   - random in 1..R: no triplet at all
#   neg   - random in -R..-1: no triplet at all
#   zeros - every change is 0: the only triplet is 0 0 0
#   twins - for random k: k, k, -2k and -k, -k, 2k (triplets that use a value twice), plus noise
#   grid  - every value of -R..R at least 3 times, then random ones from -R..R: the most triplets
#   onez  - like wide, but with exactly 1 or 2 zeros added (0 0 0 must not appear)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "wide"
R = int(args[3]) if len(args) > 3 else 100000
rng = random.Random(seed)
CAP = 30000

if vmode == "wide":
    d = [rng.randint(-R, R) for _ in range(n)]
elif vmode == "dup":
    d = [rng.randint(-R, R) for _ in range(n)]
elif vmode == "pos":
    d = [rng.randint(1, R) for _ in range(n)]
elif vmode == "neg":
    d = [rng.randint(-R, -1) for _ in range(n)]
elif vmode == "zeros":
    d = [0] * n
elif vmode == "twins":
    d = []
    while len(d) + 6 <= n * 2 // 3:
        k = rng.randint(1, R // 2)
        d += [k, k, -2 * k] if rng.random() < 0.5 else [-k, -k, 2 * k]
    while len(d) < n:
        d.append(rng.randint(-R, R))
    rng.shuffle(d)
elif vmode == "grid":
    d = [v for v in range(-R, R + 1) for _ in range(3)][:n]
    while len(d) < n:
        d.append(rng.randint(-R, R))
    rng.shuffle(d)
elif vmode == "onez":
    z = rng.randint(1, 2)
    d = [v for v in (rng.randint(-R, R) for _ in range(n - z)) if v != 0]
    while len(d) < n - z:
        d.append(rng.randint(1, R))
    d += [0] * z
    rng.shuffle(d)
else:
    raise SystemExit("unknown vmode " + vmode)

# count the different triplets (the same two-pointer walk as the reference)
s = sorted(d)
m = 0
for i in range(n - 2):
    if i > 0 and s[i] == s[i - 1]:
        continue
    l, r = i + 1, n - 1
    while l < r:
        t = s[i] + s[l] + s[r]
        if t < 0:
            l += 1
        elif t > 0:
            r -= 1
        else:
            m += 1
            l += 1
            r -= 1
            while l < r and s[l] == s[l - 1]:
                l += 1
            while l < r and s[r] == s[r + 1]:
                r -= 1
if m > CAP:
    raise SystemExit(f"{m} triplets > {CAP}: choose a smaller n or R")
sys.stdout.write(f"{n}\n" + " ".join(map(str, d)) + "\n")
