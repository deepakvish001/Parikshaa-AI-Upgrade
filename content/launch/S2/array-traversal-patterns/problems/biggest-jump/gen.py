# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), same (every position equal), rising (positions only go up),
#        falling (positions only go down), extreme (positions near lo and hi, one after the other),
#        bigdrop (small moves, plus one big drop somewhere in the middle).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    v = rng.randint(lo, hi)
    a = [v] * n
elif mode == "rising":
    a = sorted(rng.randint(lo, hi) for _ in range(n))
elif mode == "falling":
    a = sorted((rng.randint(lo, hi) for _ in range(n)), reverse=True)
elif mode == "extreme":
    a = [hi - rng.randint(0, 5) if i % 2 == 0 else lo + rng.randint(0, 5) for i in range(n)]
    if rng.random() < 0.5:
        a.reverse()
elif mode == "bigdrop":
    mid = (lo + hi) // 2
    a = [mid + rng.randint(-1000, 1000) for _ in range(n)]
    k = rng.randint(1, n - 1)
    a[k - 1] = hi
    a[k] = lo
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
