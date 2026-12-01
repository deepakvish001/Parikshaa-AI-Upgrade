# Args: seed n k [mode]. Prints one test. k = 0 picks k at random in 1..3n.
# Modes: random (a in 1..10^9, d in 0..10^6), small (a in 1..20, d in 0..5: many equal prices),
#        flat (d = 0 everywhere: the cheapest stall wins every time), big (a near 10^9 and d near 10^6:
#        totals far past 2^31), lure (one stall is cheapest at first but rises steeply; the rest are
#        a little dearer and flat), same (every stall the same).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if k == 0:
    k = rng.randint(1, 3 * n)
if mode == "small":
    a = [rng.randint(1, 20) for _ in range(n)]
    d = [rng.randint(0, 5) for _ in range(n)]
elif mode == "flat":
    a = [rng.randint(1, 10**9) for _ in range(n)]
    d = [0] * n
elif mode == "big":
    a = [rng.randint(9 * 10**8, 10**9) for _ in range(n)]
    d = [rng.randint(9 * 10**5, 10**6) for _ in range(n)]
elif mode == "lure":
    a = [rng.randint(5000, 6000) for _ in range(n)]
    d = [rng.randint(0, 2) for _ in range(n)]
    j = rng.randrange(n)
    a[j], d[j] = 1, rng.randint(10**5, 10**6)
elif mode == "same":
    x, y = rng.randint(1, 10**9), rng.randint(0, 10**6)
    a, d = [x] * n, [y] * n
else:
    a = [rng.randint(1, 10**9) for _ in range(n)]
    d = [rng.randint(0, 10**6) for _ in range(n)]
print(n, k)
print(" ".join(map(str, a)))
print(" ".join(map(str, d)))
