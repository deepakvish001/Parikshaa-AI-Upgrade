# Args: seed n k [mode]. Prints one test. k = 0 means a random k in 1..n.
# Modes: random (1..100000), small (1..10), cheapfirst (the cheapest night of each block of k is its
#        first, the next block's cheapest is its last: the block greedy leaves long gaps),
#        weekend (cheap nights every few nights), big (costs near 100000, so totals pass 2^31),
#        max (every night costs 100000), tail (the last night is very expensive: a roster that must end on it pays too much).
# Mode exact: cheap nights exactly k apart, so guards may be k nights apart but no less room is enough.
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if k == 0:
    k = rng.randint(1, n)
if mode == "exact":
    c = [rng.randint(1, 20) if (i + 1) % k == 0 else rng.randint(1000, 100000) for i in range(n)]
elif mode == "small":
    c = [rng.randint(1, 10) for _ in range(n)]
elif mode == "cheapfirst":
    c = [rng.randint(500, 1000) for _ in range(n)]
    for b, start in enumerate(range(0, n, k)):
        end = min(n, start + k) - 1
        c[start if b % 2 == 0 else end] = rng.randint(1, 20)
elif mode == "weekend":
    step = rng.randint(2, 7)
    c = [rng.randint(1, 50) if i % step == 0 else rng.randint(1000, 100000) for i in range(n)]
elif mode == "max":
    c = [100000] * n
elif mode == "big":
    c = [rng.randint(90000, 100000) for _ in range(n)]
elif mode == "tail":
    c = [rng.randint(1, 1000) for _ in range(n)]
    c[-1] = 100000
else:
    c = [rng.randint(1, 100000) for _ in range(n)]
print(n, k)
print(" ".join(map(str, c)))
