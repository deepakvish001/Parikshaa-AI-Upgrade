# Args: seed n maxv mode. Prints one test with strengths in 1..maxv.
# Modes: random, rising (each team stronger than the last), falling, valley (strong at both ends,
#        weak in the middle), peaks (a few very strong teams among weak ones), equal (all the same),
#        zigzag (strong, weak, strong, weak ...), big (strengths near maxv: the largest totals).
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "rising":
    a = sorted(rng.randint(1, maxv) for _ in range(n))
elif mode == "falling":
    a = sorted((rng.randint(1, maxv) for _ in range(n)), reverse=True)
elif mode == "valley":
    a = [max(1, int(maxv * abs(2 * i - n + 1) / max(1, n - 1))) for i in range(n)]
elif mode == "peaks":
    a = [rng.randint(1, max(1, maxv // 100)) for _ in range(n)]
    for _ in range(max(1, n // 20)):
        a[rng.randrange(n)] = rng.randint(maxv // 2, maxv)
elif mode == "equal":
    a = [rng.randint(1, maxv)] * n
elif mode == "zigzag":
    a = [rng.randint(maxv // 2, maxv) if i % 2 == 0 else rng.randint(1, max(1, maxv // 10)) for i in range(n)]
elif mode == "big":
    a = [rng.randint(max(1, maxv - 100), maxv) for _ in range(n)]
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
