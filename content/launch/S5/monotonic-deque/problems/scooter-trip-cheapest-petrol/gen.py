# Args: seed n k [mode]. Prints one test. k = 0 means a random k in 1..n.
# Modes: random (1..100000), small (1..10), rising (prices go up along the road: the cheap pumps are
#        behind, and only the tank size limits how much cheap petrol travels), falling, valley (a few
#        very cheap pumps far apart), big (prices near 100000, so the total passes 2^31), max (every
#        price 100000).
# Mode stairs: a very cheap pump and then a slightly dearer one, which must take over when the first is out of range.
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if k == 0:
    k = rng.randint(1, n)
if mode == "stairs":
    c = [1 if i % (k + 2) == 0 else 2 if i % (k + 2) == 1 else rng.randint(50000, 100000) for i in range(n)]
elif mode == "small":
    c = [rng.randint(1, 10) for _ in range(n)]
elif mode == "rising":
    c = sorted(rng.randint(1, 100000) for _ in range(n))
elif mode == "falling":
    c = sorted((rng.randint(1, 100000) for _ in range(n)), reverse=True)
elif mode == "valley":
    c = [rng.randint(50000, 100000) for _ in range(n)]
    for _ in range(max(1, n // max(1, 3 * k))):
        c[rng.randrange(n)] = rng.randint(1, 100)
elif mode == "big":
    c = [rng.randint(90000, 100000) for _ in range(n)]
elif mode == "max":
    c = [100000] * n
else:
    c = [rng.randint(1, 100000) for _ in range(n)]
print(n, k)
print(" ".join(map(str, c)))
