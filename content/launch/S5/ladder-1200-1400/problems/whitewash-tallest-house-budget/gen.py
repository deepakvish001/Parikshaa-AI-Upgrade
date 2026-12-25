# Args: seed n maxh budget mode. Prints one test. budget = 0 picks a budget that allows runs of
# about n / 10 houses of average height; budget = -1 picks 10^18 (every run fits).
# Modes: random (1..maxh), spikes (low houses with a few very tall ones), rising, falling,
#        equal (all maxh), valley (tall at both ends, low in the middle), blocks (runs of equal
#        heights, so many runs tie for the longest),
#        late (tall houses, then low ones in the last quarter: the longest run ends at house n).
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxh, budget = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "spikes":
    h = [rng.randint(1, max(1, maxh // 100)) for _ in range(n)]
    for _ in range(max(1, n // 30)):
        h[rng.randrange(n)] = rng.randint(maxh // 2, maxh)
elif mode == "late":
    k = max(1, n // 4)
    h = [rng.randint(max(1, maxh // 2), maxh) for _ in range(n - k)]
    h += [rng.randint(1, max(1, maxh // 100)) for _ in range(k)]
elif mode == "rising":
    h = sorted(rng.randint(1, maxh) for _ in range(n))
elif mode == "falling":
    h = sorted((rng.randint(1, maxh) for _ in range(n)), reverse=True)
elif mode == "equal":
    h = [maxh] * n
elif mode == "valley":
    h = [max(1, int(maxh * abs(2 * i - n + 1) / max(1, n - 1))) for i in range(n)]
elif mode == "blocks":
    h = []
    while len(h) < n:
        h += [rng.randint(1, maxh)] * rng.randint(1, 5)
    h = h[:n]
else:
    h = [rng.randint(1, maxh) for _ in range(n)]
if budget == 0:
    avg = sum(h) // n
    budget = max(1, avg * max(1, n // 10))
elif budget == -1:
    budget = 10 ** 18
print(n, budget)
print(" ".join(map(str, h)))
