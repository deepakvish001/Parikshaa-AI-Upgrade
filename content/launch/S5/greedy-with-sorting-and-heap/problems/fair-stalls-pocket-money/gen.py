# Args: seed t n m maxa [mode]. Prints one test file with t fetes.
# n = 0 picks a random n in 1..10 per fete; m = -1 picks a random m in 0..maxa. Amounts are in -maxa..maxa.
# Modes: random (default),
#        trap (a big purchase early, then many small ones: never taking a stop back fails),
#        order (purchases come before the prizes: ignoring the order of the stalls fails),
#        rich (a lot of money and big prizes: the money passes 2147483647),
#        spend (almost every stall is a purchase).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, m0, maxa = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 10)
    m = m0 if m0 >= 0 else rng.randint(0, maxa)
    if mode == "trap":
        a = []
        while len(a) < n:
            a.append(-rng.randint(maxa // 2, maxa))
            for _ in range(rng.randint(2, 6)):
                if len(a) < n:
                    a.append(-rng.randint(1, max(1, maxa // 10)) if rng.random() < 0.8 else rng.randint(1, maxa // 3))
    elif mode == "order":
        k = n // 2
        a = [-rng.randint(1, maxa) for _ in range(k)] + [rng.randint(0, maxa) for _ in range(n - k)]
    elif mode == "rich":
        a = [rng.randint(maxa // 2, maxa) if rng.random() < 0.5 else -rng.randint(1, maxa) for _ in range(n)]
    elif mode == "spend":
        a = [-rng.randint(0, maxa) if rng.random() < 0.9 else rng.randint(0, maxa) for _ in range(n)]
    else:
        a = [rng.randint(-maxa, maxa) for _ in range(n)]
    lines.append(f"{n} {m}")
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
