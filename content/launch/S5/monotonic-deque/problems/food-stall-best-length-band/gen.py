# Args: seed n L R [mode]. Prints one test. L = 0 or R = 0 picks it at random (keeping L <= R <= n).
# Modes: random (-100000..100000), small (-10..10), neg (every day loses money), big (large profits, so
#        sums pass 2^31), longrun (a long good season longer than R, with losses around it: the upper limit
#        matters), max / min (every day 100000 / -100000), dips (good days with a few deep losses).
# Mode early: only the first L days are good, so the best booking starts on day 1 and ends before day R.
import random
import sys

args = sys.stdin.readline().split()
seed, n, L, R = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if L == 0:
    L = rng.randint(1, n)
if R == 0:
    R = rng.randint(L, n)
if mode == "early":
    p = [rng.randint(50000, 100000) if i < L else rng.randint(-100000, -50000) for i in range(n)]
elif mode == "small":
    p = [rng.randint(-10, 10) for _ in range(n)]
elif mode == "max":
    p = [100000] * n
elif mode == "min":
    p = [-100000] * n
elif mode == "neg":
    p = [rng.randint(-100000, -1) for _ in range(n)]
elif mode == "big":
    p = [rng.randint(60000, 100000) if rng.random() < 0.95 else rng.randint(-100000, 0) for _ in range(n)]
elif mode == "longrun":
    p = [rng.randint(-100000, -50000) for _ in range(n)]
    start = rng.randint(0, max(0, n - 1))
    length = min(n - start, max(1, 2 * R))
    for i in range(start, start + length):
        p[i] = rng.randint(1000, 100000)
elif mode == "dips":
    p = [rng.randint(0, 3000) for _ in range(n)]
    for _ in range(max(1, n // 50)):
        p[rng.randrange(n)] = rng.randint(-100000, -50000)
else:
    p = [rng.randint(-100000, 100000) for _ in range(n)]
print(n, L, R)
print(" ".join(map(str, p)))
