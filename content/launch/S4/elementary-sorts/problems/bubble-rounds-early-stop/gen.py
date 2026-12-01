# Args: seed n mode. Prints one test.
# Modes: random (heights 1..3000), ties (heights 1..4), sorted (non-decreasing: 1 pass), reverse (non-increasing),
# shortlast (the shortest child at the end: n passes), tallfirst (the tallest first, the rest sorted: 2 passes),
# same (all equal: 1 pass), nearly (sorted, then a few neighbour pairs swapped).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 3000
if mode == "ties":
    a = [rng.randint(1, 4) for _ in range(n)]
elif mode == "sorted":
    a = sorted(rng.randint(1, M) for _ in range(n))
elif mode == "reverse":
    a = sorted((rng.randint(1, M) for _ in range(n)), reverse=True)
elif mode == "shortlast":
    a = [rng.randint(2, M) for _ in range(n - 1)] + [1]
elif mode == "tallfirst":
    a = [M] + sorted(rng.randint(1, M - 1) for _ in range(n - 1))
elif mode == "same":
    a = [rng.randint(1, M)] * n
elif mode == "nearly":
    a = sorted(rng.randint(1, M) for _ in range(n))
    if n > 1:
        for _ in range(max(1, n // 50)):
            j = rng.randrange(n - 1)
            a[j], a[j + 1] = a[j + 1], a[j]
else:
    a = [rng.randint(1, M) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
