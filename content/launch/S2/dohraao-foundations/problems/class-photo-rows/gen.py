# Args: seed n k [mode]. Prints one test: n heights (90..200) in rows of k.
# Modes: random (default), lastbig (the tallest of every row stands last in it),
#        falling (heights go down along the line, so every row is shorter than the one before),
#        same (everyone has the same height), extremes (only 90 and 200).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "same":
    h = [rng.randint(90, 200)] * n
elif mode == "extremes":
    h = [rng.choice([90, 200]) for _ in range(n)]
elif mode == "falling":
    h = sorted((rng.randint(90, 200) for _ in range(n)), reverse=True)
else:
    h = [rng.randint(90, 199) for _ in range(n)]
    if mode == "lastbig":
        for start in range(0, n, k):
            end = min(start + k, n) - 1
            h[end] = max(h[start:end + 1]) + 1 if max(h[start:end + 1]) < 200 else 200
            for j in range(start, end):
                if h[j] >= h[end]:
                    h[j] = h[end] - 1
print(n, k)
print(" ".join(map(str, h)))
