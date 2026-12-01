# Args: seed n maxv mode [pos]. Prints one test. Every value is in -maxv..maxv.
# Modes: sorted (non-decreasing; a small maxv gives many equal neighbours), equal (all the same value),
# dropat (sorted, but the first step down is at pos; pos 0 = a random place; after it the list is sorted again),
# dropmany (the first step down is at pos and everything after it is random, so more steps down follow),
# random (any values), desc (non-increasing).
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
pos = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)


def sorted_list(k):
    # values from -maxv + 1, so a value 1 lower always exists for a step down
    return sorted(rng.randint(-maxv + 1, maxv) for _ in range(k))


if mode == "sorted":
    a = sorted_list(n)
elif mode == "equal":
    a = [rng.randint(-maxv, maxv)] * n
elif mode in ("dropat", "dropmany") and n >= 2:
    p = pos if 1 <= pos < n else rng.randint(1, n - 1)
    a = sorted_list(n)
    # 0-based a[p] is the 1-based value p + 1: make it smaller than the 1-based value p
    gap = max(1, maxv // 10)
    a[p] = rng.randint(max(-maxv, a[p - 1] - gap), a[p - 1] - 1)
    if mode == "dropmany":
        for j in range(p + 1, n):
            a[j] = rng.randint(-maxv, maxv)
elif mode == "desc":
    a = sorted((rng.randint(-maxv, maxv) for _ in range(n)), reverse=True)
else:
    a = [rng.randint(-maxv, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
