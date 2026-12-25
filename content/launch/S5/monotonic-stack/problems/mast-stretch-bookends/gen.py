# Args: seed n maxh [mode]. Prints one test: n mast heights (1 <= h <= maxh).
# mode: random (default), equal, few (values 1..3), inc, dec, blocks (runs of equal values),
#       walls (equal tall masts with random lower ones between), valley, spikes (a few very tall masts),
#       mirror (falling, then the same heights rising: each pair is matched across a deep stack), saw (rising
#       teeth of the heights 1..1000).
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxh = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "equal":
    h = [rng.randint(1, maxh)] * n
elif mode == "few":
    h = [rng.randint(1, min(3, maxh)) for _ in range(n)]
elif mode == "inc":
    h = sorted(rng.randint(1, maxh) for _ in range(n))
elif mode == "dec":
    h = sorted((rng.randint(1, maxh) for _ in range(n)), reverse=True)
elif mode == "blocks":
    h = []
    while len(h) < n:
        h += [rng.randint(1, maxh)] * rng.randint(1, 30)
    h = h[:n]
elif mode == "mirror":
    half = sorted(rng.sample(range(1, maxh + 1), n // 2), reverse=True)
    h = half + half[::-1] + [maxh] * (n - 2 * len(half))
elif mode == "saw":
    h = [i % min(1000, maxh) + 1 for i in range(n)]
elif mode == "walls":
    top = maxh
    h = [top if rng.random() < 0.2 else rng.randint(1, max(1, top - 1)) for _ in range(n)]
elif mode == "valley":
    h = sorted((rng.randint(1, maxh) for _ in range(n // 2)), reverse=True) + sorted(rng.randint(1, maxh) for _ in range(n - n // 2))
elif mode == "spikes":
    h = [maxh if rng.random() < 0.01 else rng.randint(1, max(1, maxh // 2)) for _ in range(n)]
else:
    h = [rng.randint(1, maxh) for _ in range(n)]
print(n)
print(" ".join(map(str, h)))
