# Args: seed n mode. Prints one test.
# Modes: random (1..10^6), small (1..9, many ties), falling (prices only go down: every pair regrets),
#        rising (no pair regrets: answer 0), equal (one price: answer 0), twohalf (the first half near
#        10^6, the second half near 1: the largest totals, about 2.5 * 10^15), zigzag (high, low, high, low),
#        dip (rising prices with a few deep dips).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10 ** 6
if mode == "small":
    p = [rng.randint(1, 9) for _ in range(n)]
elif mode == "falling":
    p = sorted((rng.randint(1, M) for _ in range(n)), reverse=True)
elif mode == "rising":
    p = sorted(rng.randint(1, M) for _ in range(n))
elif mode == "equal":
    v = rng.randint(1, M)
    p = [v] * n
elif mode == "twohalf":
    h = n // 2
    p = [rng.randint(M - 100, M) for _ in range(h)] + [rng.randint(1, 100) for _ in range(n - h)]
elif mode == "zigzag":
    p = [rng.randint(M // 2, M) if i % 2 == 0 else rng.randint(1, M // 2) for i in range(n)]
elif mode == "dip":
    p = sorted(rng.randint(1, M) for _ in range(n))
    for _ in range(max(1, n // 50)):
        p[rng.randrange(n)] = rng.randint(1, 100)
else:
    p = [rng.randint(1, M) for _ in range(n)]
print(n)
print(" ".join(map(str, p)))
