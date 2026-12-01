# Args: seed n mode [maxv]. Prints one test.
# Modes: random (values in 0..maxv), even (all even), odd (all odd), skew (about 90% even),
# big (values near 10^9). maxv defaults to 10^9; keep it small for large n so the input stays under 1 MiB.
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
maxv = int(args[3]) if len(args) > 3 else 10**9
rng = random.Random(seed)
if mode == "even":
    a = [2 * rng.randint(0, maxv // 2) for _ in range(n)]
elif mode == "odd":
    a = [2 * rng.randint(0, (maxv - 1) // 2) + 1 for _ in range(n)]
elif mode == "skew":
    a = [2 * rng.randint(0, (maxv - 1) // 2) + 1 if rng.random() < 0.1 else 2 * rng.randint(0, maxv // 2)
         for _ in range(n)]
elif mode == "big":
    a = [rng.randint(10**9 - 1000, 10**9) for _ in range(n)]
else:
    a = [rng.randint(0, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
