# Args: seed n k c maxa [mode]. Prints one test: n stalls with joy in -maxa..maxa.
# k <= 0 means a random k in 1..n; k > n is clipped to n. c < 0 means a random c in 0..maxa / 4.
# Modes: random (default), rare (losses with rare big gains: restarting and skipping matter),
#        allneg (only losses), allpos (only gains), far (big gains about k apart with losses between),
#        max (every stall is maxa), decay (a big gain early, then small gains: an old stall with a big total but a long walk).
# Mode exact: big gains exactly k apart with big losses between, so every hop must use the full k.
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, c, maxa = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
if k <= 0:
    k = rng.randint(1, n)
k = min(k, n)
if c < 0:
    c = rng.randint(0, max(0, maxa // 4))
if mode == "exact":
    a = [maxa if i % k == 0 else -maxa for i in range(n)]
elif mode == "rare":
    a = [rng.randint(maxa // 2, maxa) if rng.random() < 0.1 else -rng.randint(0, maxa) for _ in range(n)]
elif mode == "allneg":
    a = [-rng.randint(1, maxa) for _ in range(n)]
elif mode == "allpos":
    a = [rng.randint(0, maxa) for _ in range(n)]
elif mode == "far":
    a = [-rng.randint(maxa // 2, maxa) for _ in range(n)]
    i = rng.randint(0, max(0, k - 1))
    while i < n:
        a[i] = rng.randint(maxa // 2, maxa)
        i += rng.randint(max(1, k - 1), k + 1)
elif mode == "max":
    a = [maxa] * n
elif mode == "decay":
    a = [rng.randint(0, max(1, maxa // 20)) for _ in range(n)]
    for _ in range(max(1, n // 50)):
        a[rng.randint(0, n - 1)] = maxa
else:
    a = [rng.randint(-maxa, maxa) for _ in range(n)]
print(n, k, c)
print(" ".join(map(str, a)))
