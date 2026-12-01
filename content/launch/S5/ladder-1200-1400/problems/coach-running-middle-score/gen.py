# Args: seed n maxs [mode]. Prints one test: n scores in 0..maxs, in batting order.
# Modes: random (default), rising (every score is higher than the last: everything lands in
#        the bigger half and must be moved), falling, zigzag (very low and very high in turns),
#        few (only 3 distinct scores: equal scores on both sides of the middle), big (all near maxs).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "rising":
    a = sorted(rng.randint(0, m) for _ in range(n))
elif mode == "falling":
    a = sorted((rng.randint(0, m) for _ in range(n)), reverse=True)
elif mode == "zigzag":
    a = [rng.randint(0, m // 10) if i % 2 == 0 else rng.randint(m - m // 10, m) for i in range(n)]
elif mode == "few":
    vals = [rng.randint(0, m) for _ in range(3)]
    a = [rng.choice(vals) for _ in range(n)]
elif mode == "big":
    a = [rng.randint(m - m // 100, m) for _ in range(n)]
else:
    a = [rng.randint(0, m) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
