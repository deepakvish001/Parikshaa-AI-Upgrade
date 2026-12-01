# Args: seed n mode. Prints one test.
# Modes: random (heights 1..3, many short stretches), blocks (random stretch lengths 1..50),
# ties (several stretches of the same top length), longend (the longest stretch is the last one),
# allequal (one stretch of length n), wide (heights anywhere in 1..10^6).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
TOP = 10**6


def blocks(total, longest):
    h = []
    last = 0
    while len(h) < total:
        v = rng.randint(1, TOP)
        while v == last:
            v = rng.randint(1, TOP)
        h.extend([v] * min(rng.randint(1, longest), total - len(h)))
        last = v
    return h


if mode == "allequal":
    h = [rng.randint(1, TOP)] * n
elif mode == "wide":
    h = [rng.randint(1, TOP) for _ in range(n)]
elif mode == "blocks":
    h = blocks(n, 50)
elif mode == "ties":
    k = max(1, n // 10)
    h = []
    last = 0
    while len(h) < n:
        v = rng.randint(1, 5)
        while v == last:
            v = rng.randint(1, 5)
        h.extend([v] * min(rng.choice([k, rng.randint(1, max(1, k - 1))]), n - len(h)))
        last = v
elif mode == "longend":
    tail = max(1, n // 3)
    head = blocks(n - tail, max(1, tail - 1)) if n > tail else []
    v = rng.randint(1, TOP)
    while head and v == head[-1]:
        v = rng.randint(1, TOP)
    h = head + [v] * tail
else:
    h = [rng.randint(1, 3) for _ in range(n)]
print(n)
print(" ".join(map(str, h)))
