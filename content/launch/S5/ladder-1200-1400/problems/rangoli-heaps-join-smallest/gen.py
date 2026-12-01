# Args: seed n maxw [mode]. Prints one test: n heap weights in 1..maxw.
# Modes: random (default), equal (all the same: ties everywhere), few (3 distinct weights),
#        rising (weights grow along the row: joins happen at the left end again and again),
#        valley (heavy at both ends, light in the middle: joins grow from the middle outwards),
#        heavy (every weight close to maxw: big sums for the 64-bit trap).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "equal":
    v = rng.randint(1, m)
    w = [v] * n
elif mode == "few":
    vals = [rng.randint(1, m) for _ in range(3)]
    w = [rng.choice(vals) for _ in range(n)]
elif mode == "rising":
    w = sorted(rng.randint(1, m) for _ in range(n))
elif mode == "valley":
    w = sorted(rng.randint(1, m) for _ in range(n))
    w = w[::2][::-1] + w[1::2]
elif mode == "heavy":
    w = [rng.randint(max(1, m - m // 100), m) for _ in range(n)]
else:
    w = [rng.randint(1, m) for _ in range(n)]
print(n)
print(" ".join(map(str, w)))
