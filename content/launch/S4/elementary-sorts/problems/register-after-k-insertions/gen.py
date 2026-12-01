# Args: seed n k maxv mode. Prints one test: "n k", then the n sheet codes a[1..n].
# k = -1 in the args means k = n - 1 (the whole insertion sort).
# Modes:
#   random   - every code uniform in 1..maxv
#   reversed - distinct codes in decreasing order (every step shifts the new sheet to the front)
#   sorted   - codes already non-decreasing (no step moves anything)
#   few      - codes from only 3 values, many repeats
#   frontmin - random, but sheet k + 1 holds the smallest code, so the last step must reach position 1
#   tailmess - random, with the smallest codes placed after position k + 1 (they must stay where they are)
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if k < 0:
    k = n - 1

if mode == "reversed":
    a = sorted(rng.sample(range(1, maxv + 1), n), reverse=True)
elif mode == "sorted":
    a = sorted(rng.randint(1, maxv) for _ in range(n))
elif mode == "few":
    vals = rng.sample(range(1, maxv + 1), 3)
    a = [rng.choice(vals) for _ in range(n)]
elif mode == "frontmin":
    a = [rng.randint(2, maxv) for _ in range(n)]
    a[k] = 1
elif mode == "tailmess":
    a = [rng.randint(maxv // 2 + 1, maxv) for _ in range(n)]
    for i in range(k + 1, n):
        if rng.random() < 0.5:
            a[i] = rng.randint(1, maxv // 2)
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
print(n, k)
print(" ".join(map(str, a)))
