# Args: seed n mode. Prints one test.
# Modes: random (weights 1..10^6), ties (weights 1..4, many equal jars), sorted (already non-decreasing),
# reverse (strictly decreasing), same (every jar equal), lightlast (the lightest jar sits at the end, several copies
# of it), big (weights near 10^6).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10**6
if mode == "ties":
    a = [rng.randint(1, 4) for _ in range(n)]
elif mode == "sorted":
    a = sorted(rng.randint(1, M) for _ in range(n))
elif mode == "reverse":
    a = sorted(rng.sample(range(1, M + 1), n), reverse=True)
elif mode == "same":
    v = rng.randint(1, M)
    a = [v] * n
elif mode == "lightlast":
    a = [rng.randint(2, 9) for _ in range(n - 1)] + [1]
    for _ in range(max(1, n // 10)):
        a[rng.randrange(n)] = 1
elif mode == "big":
    a = [rng.randint(M - 50, M) for _ in range(n)]
else:
    a = [rng.randint(1, M) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
