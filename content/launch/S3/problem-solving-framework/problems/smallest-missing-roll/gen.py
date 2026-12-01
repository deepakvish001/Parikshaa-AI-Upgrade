# Args: seed n mode. Prints one test.
# Modes: random (values in 1..2n), perm (1..n shuffled, answer n + 1), gap (1..n+1 without one value),
# dup (every value of 1..m with repeats, m < n), big (all values above n + 1, answer 1),
# desc (n, n - 1, ..., 1), wide (values anywhere in 1..10^6).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
TOP = 10**6
if mode == "perm":
    a = list(range(1, n + 1))
    rng.shuffle(a)
elif mode == "gap":
    a = list(range(1, n + 2))
    a.remove(rng.randint(1, n + 1))
    rng.shuffle(a)
elif mode == "dup":
    m = max(1, n // 2)
    a = list(range(1, m + 1)) + [rng.randint(1, m) for _ in range(n - m)]
    rng.shuffle(a)
elif mode == "big":
    a = [rng.randint(min(n + 2, TOP), TOP) for _ in range(n)]
elif mode == "desc":
    a = list(range(n, 0, -1))
elif mode == "wide":
    a = [rng.randint(1, TOP) for _ in range(n)]
else:
    a = [rng.randint(1, 2 * n) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
