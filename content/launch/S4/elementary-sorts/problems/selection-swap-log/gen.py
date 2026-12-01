# Args: seed n maxv mode. Prints one test. Every value is in 1..maxv.
# Modes: random (any values), sorted (non-decreasing, so no swap), reversed (non-increasing),
# fewdistinct (values 1..maxv with small maxv: many equal values, so "the first minimum" matters),
# equal (all the same), nearly (sorted, then a few random pairs exchanged),
# perm (a shuffled 1..n; maxv is ignored), rot (distinct sorted values turned left by 1: n - 1 swaps, the most).
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "sorted":
    a = sorted(rng.randint(1, maxv) for _ in range(n))
elif mode == "reversed":
    a = sorted((rng.randint(1, maxv) for _ in range(n)), reverse=True)
elif mode == "equal":
    a = [rng.randint(1, maxv)] * n
elif mode == "nearly":
    a = sorted(rng.randint(1, maxv) for _ in range(n))
    for _ in range(max(1, n // 50)):
        x, y = rng.randrange(n), rng.randrange(n)
        a[x], a[y] = a[y], a[x]
elif mode == "perm":
    a = list(range(1, n + 1))
    rng.shuffle(a)
elif mode == "rot":
    a = sorted(rng.sample(range(1, maxv + 1), n))
    a = a[1:] + a[:1]
else:  # random and fewdistinct
    a = [rng.randint(1, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
