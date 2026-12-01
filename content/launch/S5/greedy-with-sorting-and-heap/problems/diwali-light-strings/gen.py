# Args: seed t n k maxx [mode]. Prints one test file with t lanes.
# n = 0 picks a random n in 1..8 per lane; k = 0 picks a random k in 1..n. Positions are in 0..maxx.
# Modes: random (default),
#        even (evenly spaced houses with one slightly bigger gap: cutting at the biggest gaps fails),
#        dup (few distinct spots, often k >= the number of spots: the answer is often 0),
#        far (most positions near the top of the range, a few near 0),
#        big (positions spread over 0..maxx with small k: the answer is large).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, k0, maxx = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 8)
    k = k0 if k0 > 0 else rng.randint(1, n)
    if mode == "even":
        step = max(1, maxx // max(1, n + 1))
        start = rng.randint(0, max(0, maxx - step * n))
        xs = [start + i * step for i in range(n - 1)]
        xs.append(min(maxx, (xs[-1] if xs else start) + step + rng.randint(1, max(1, step // 2))))
    elif mode == "dup":
        spots = [rng.randint(0, maxx) for _ in range(rng.randint(1, 3))]
        xs = [rng.choice(spots) for _ in range(n)]
    elif mode == "far":
        xs = [rng.randint(0, maxx // 100) if rng.random() < 0.2 else rng.randint(maxx - maxx // 50, maxx) for _ in range(n)]
    else:
        xs = [rng.randint(0, maxx) for _ in range(n)]
    rng.shuffle(xs)
    lines.append(f"{n} {k}")
    lines.append(" ".join(map(str, xs)))
print("\n".join(lines))
