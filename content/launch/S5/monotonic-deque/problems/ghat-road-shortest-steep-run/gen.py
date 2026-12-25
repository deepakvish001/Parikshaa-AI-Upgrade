# Args: seed n d [mode]. Prints one test. d = -1 means: pick d so that the answer is long (about n / 2).
# Modes: random (0..1000000), walk (a random walk with small steps, so steep runs are long),
#        downhill (the steep runs go down), flat (all heights within d - 1: the answer is -1),
#        slope (a slow steady climb: the only steep runs are very long), small (heights 0..20).
# Mode overlap: the shortest steep run starts inside a longer steep run found just before it (d >= 10).
import random
import sys

args = sys.stdin.readline().split()
seed, n, d = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "overlap":
    low, mid = [0, 1], 3 * d // 5
    k = max(1, n // 4)
    part = low + [mid] * k + [d, 8 * d // 5]
    at = rng.randint(0, n - len(part))
    h = [0] * at + part + [8 * d // 5] * (n - at - len(part))
elif mode == "walk":
    x = 500000
    h = []
    for _ in range(n):
        x = min(1000000, max(0, x + rng.randint(-3, 3)))
        h.append(x)
elif mode == "downhill":
    x = 1000000
    h = []
    for _ in range(n):
        x = min(1000000, max(0, x - rng.randint(0, 3) + (rng.randint(0, 2) if rng.random() < 0.3 else 0)))
        h.append(x)
elif mode == "flat":
    base = rng.randint(0, 1000000 - max(1, d))
    h = [base + rng.randint(0, max(0, d - 1)) for _ in range(n)]
elif mode == "slope":
    h = [min(1000000, i * 10 + rng.randint(0, 9)) for i in range(n)]
elif mode == "small":
    h = [rng.randint(0, 20) for _ in range(n)]
else:
    h = [rng.randint(0, 1000000) for _ in range(n)]
if d == -1:
    d = max(h[: n // 2 + 1]) - min(h[: n // 2 + 1])
print(n, d)
print(" ".join(map(str, h)))
