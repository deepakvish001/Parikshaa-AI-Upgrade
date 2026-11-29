# Args: seed n mode. Prints one test (n must be odd).
# Modes: random (0..10^6), small (0..3, many repeats), asc (already sorted), desc (sorted from the top),
# same (one score n times), extremes (only 0 and 10^6, with one 7 in the middle of the sorted order),
# trap (the middle of the unsorted input is the largest score, so reading it without sorting is wrong).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10**6
if mode == "small":
    a = [rng.randint(0, 3) for _ in range(n)]
elif mode == "same":
    v = rng.randint(0, M)
    a = [v] * n
elif mode == "extremes":
    a = [0] * (n // 2) + [M] * (n // 2) + [7]
    rng.shuffle(a)
else:
    a = [rng.randint(0, M) for _ in range(n)]
    if mode == "asc":
        a.sort()
    elif mode == "desc":
        a.sort(reverse=True)
    elif mode == "trap":
        rng.shuffle(a)
        a[n // 2] = M
        if n > 1:
            a[(n + 1) // 2 % n] = 0
print(n)
print(" ".join(map(str, a)))
