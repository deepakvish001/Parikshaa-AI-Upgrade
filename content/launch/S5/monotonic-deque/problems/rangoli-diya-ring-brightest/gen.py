# Args: seed n k [mode]. Prints one test. k = 0 means a random k in 1..n.
# Modes: random (1..10000), ties (a few values), peakend (the brightest diya is the last one, so only
#        arcs that go round the circle see it), rise, fall, flat, spike (one bright diya near the start).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if k == 0:
    k = rng.randint(1, n)
if mode == "ties":
    vals = rng.sample(range(1, 10001), 3)
    b = [rng.choice(vals) for _ in range(n)]
elif mode == "peakend":
    b = [rng.randint(1, 5000) for _ in range(n)]
    b[-1] = 10000
elif mode == "rise":
    b = sorted(rng.randint(1, 10000) for _ in range(n))
elif mode == "fall":
    b = sorted((rng.randint(1, 10000) for _ in range(n)), reverse=True)
elif mode == "flat":
    b = [rng.randint(1, 10000)] * n
elif mode == "spike":
    b = [rng.randint(1, 3000) for _ in range(n)]
    b[rng.randint(0, min(n - 1, 2))] = 10000
else:
    b = [rng.randint(1, 10000) for _ in range(n)]
print(n, k)
print(" ".join(map(str, b)))
