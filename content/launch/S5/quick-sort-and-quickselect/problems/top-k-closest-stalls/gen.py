# Args: seed n lo hi [mode] [kmode]. Prints one test: n stall positions in lo..hi, home h, and k.
# Modes: random (default: h random in lo..hi),
#        sym (many pairs of stalls at the same distance on both sides of home: ties),
#        sortedkeys (home at lo, stalls all different and listed from near to far: keys come sorted),
#        same (every stall at one spot), dup (stalls on 6 spots only),
#        far (home near one end of the road, stalls packed near both ends: distances near 3 * 10^9).
# kmode: random (default), small (1..5), large (n-5..n), all (k = n), half (k = n / 2).
# More mode: twospots (all stalls at h - D and h + D with D large).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
kmode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

h = rng.randint(lo, hi)
if mode == "sym":
    h = rng.randint((3 * lo + hi) // 4, (lo + 3 * hi) // 4)
    span = min(h - lo, hi - h)
    a = []
    while len(a) < n:
        dd = rng.randint(0, max(0, min(span, 40)))
        a.append(h - dd)
        if len(a) < n:
            a.append(h + dd)
    rng.shuffle(a)
elif mode == "sortedkeys":
    h = lo
    if hi - lo >= 2 * n:
        a = sorted(rng.sample(range(lo + 1, hi + 1), n))
    else:
        a = sorted(rng.randint(lo, hi) for _ in range(n))
elif mode == "same":
    spot = rng.randint(lo, hi)
    a = [spot] * n
elif mode == "dup":
    spots = [rng.randint(lo, hi) for _ in range(6)]
    a = [rng.choice(spots) for _ in range(n)]
elif mode == "far":
    w = max(1, (hi - lo) // 1000)
    h = rng.randint(lo, lo + w)
    a = [rng.randint(lo, lo + 3 * w) if rng.random() < 0.3 else rng.randint(hi - w, hi) for _ in range(n)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]

if mode == "twospots":
    # every stall is D to the left or D to the right of home: one big tie in distance, D above 2^30
    h = rng.randint(-1000, 1000)
    d = rng.randint(1100000000, 1400000000)
    a = [h + rng.choice((-d, d)) for _ in range(n)]
if kmode == "small":
    k = min(n, rng.randint(1, 5))
elif kmode == "large":
    k = max(1, n - rng.randint(0, 5))
elif kmode == "all":
    k = n
elif kmode == "half":
    k = max(1, n // 2)
else:
    k = rng.randint(1, n)
print(n, h, k)
print(" ".join(map(str, a)))
