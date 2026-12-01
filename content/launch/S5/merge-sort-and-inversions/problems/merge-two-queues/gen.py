# Args: seed n m lo hi [mode]. Prints one test: queue A (n heights) and queue B (m heights), each sorted,
# heights in lo..hi (inside 100..200).
# Modes: random (default), ties (only 3 heights, so many equal pairs across the queues),
#        alow (every A is shorter than every B: B is the queue left over),
#        blow (every B is shorter than every A: A is left over), same (everyone has height lo),
#        late (queue B has its students only at the tall end, so B is left over and ties come late).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def heights(k, a, b):
    return sorted(rng.randint(a, b) for _ in range(k))


if mode == "ties":
    pool = sorted(rng.sample(range(lo, hi + 1), 3))
    a = sorted(rng.choice(pool) for _ in range(n))
    b = sorted(rng.choice(pool) for _ in range(m))
elif mode == "alow":
    mid = (lo + hi) // 2
    a, b = heights(n, lo, mid), heights(m, mid + 1, hi)
elif mode == "blow":
    mid = (lo + hi) // 2
    a, b = heights(n, mid + 1, hi), heights(m, lo, mid)
elif mode == "same":
    a, b = [lo] * n, [lo] * m
elif mode == "late":
    mid = (lo + hi) // 2
    a, b = heights(n, lo, mid), heights(m, mid, hi)
else:
    a, b = heights(n, lo, hi), heights(m, lo, hi)
print(n, m)
print(" ".join(map(str, a)))
print(" ".join(map(str, b)))
