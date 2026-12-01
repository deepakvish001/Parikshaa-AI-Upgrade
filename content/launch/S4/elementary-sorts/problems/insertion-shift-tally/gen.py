# Args: seed n mode. Prints one test.
# Modes: random (numbers 1..10^9), dups (numbers 1..5, many duplicate stamps), sorted (non-decreasing, 0 shifts),
# reverse (strictly decreasing, the most shifts n(n-1)/2), same (all equal), nearly (sorted, then a few neighbour
# pairs swapped: few shifts), smalllast (the smallest stamp at the end), twokinds (numbers 1..2).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10**9
if mode == "dups":
    a = [rng.randint(1, 5) for _ in range(n)]
elif mode == "twokinds":
    a = [rng.randint(1, 2) for _ in range(n)]
elif mode == "sorted":
    a = sorted(rng.randint(1, M) for _ in range(n))
elif mode == "reverse":
    a = sorted(rng.sample(range(1, M + 1), n), reverse=True)
elif mode == "same":
    a = [rng.randint(1, M)] * n
elif mode == "nearly":
    a = sorted(rng.sample(range(1, M + 1), n))
    if n > 1:
        for _ in range(max(1, n // 20)):
            j = rng.randrange(n - 1)
            a[j], a[j + 1] = a[j + 1], a[j]
elif mode == "smalllast":
    a = [rng.randint(2, M) for _ in range(n - 1)] + [1]
else:
    a = [rng.randint(1, M) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
