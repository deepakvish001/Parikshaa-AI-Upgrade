# Args: seed n k [mode]. Prints one test. k = 0 picks k at random in 2..n + 2.
# Modes: random (1..10^6), small (1..10), same (one weight for all), big (near 10^6: totals pass 2^31),
#        skew (a few heavy lumps and many light ones), pad (k chosen so that (n - 1) % (k - 1) != 0,
#        when possible), exact (k chosen so that (n - 1) % (k - 1) == 0, when possible),
#        spread (weights from 1 to 10^6 on a log scale: pressed lumps fall between untouched ones, so
#        sorting once and pressing in that order is wrong).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if k == 0:
    k = rng.randint(2, n + 2)
    if mode == "pad":
        for _ in range(100):
            if (n - 1) % (k - 1) != 0:
                break
            k = rng.randint(3, n + 2)
    elif mode == "exact":
        divs = [d + 1 for d in range(1, n) if (n - 1) % d == 0 and d >= 2]
        if divs:
            k = rng.choice(divs)
if mode == "small":
    w = [rng.randint(1, 10) for _ in range(n)]
elif mode == "same":
    x = rng.randint(1, 10**6)
    w = [x] * n
elif mode == "big":
    w = [rng.randint(9 * 10**5, 10**6) for _ in range(n)]
elif mode == "skew":
    w = [rng.randint(1, 20) for _ in range(n)]
    for _ in range(max(1, n // 20)):
        w[rng.randrange(n)] = rng.randint(10**5, 10**6)
elif mode == "spread":
    w = [int(10 ** (rng.random() * 6)) for _ in range(n)]
else:
    w = [rng.randint(1, 10**6) for _ in range(n)]
print(n, k)
print(" ".join(map(str, w)))
