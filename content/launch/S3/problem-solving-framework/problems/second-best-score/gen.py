# Args: seed n mode. Prints one test: n, then n scores on 1 line.
# Modes:
#   random - scores from -10^9 to 10^9
#   small  - scores from -5 to 5 (many ties; the brute checks these)
#   neg    - every score negative, from -10^9 to -1
#   same   - every score equal (the answer is NONE); a short score when n > 80000
#   topdup - the top score is repeated about n/4 times
#   wide   - scores from -99 to 999 (keeps n = 200000 under 1 MiB)
#   rising - scores sorted in increasing order, with repeats
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
B = 10**9
if mode == "small":
    a = [rng.randint(-5, 5) for _ in range(n)]
elif mode == "neg":
    a = [rng.randint(-B, -1) for _ in range(n)]
elif mode == "same":
    v = rng.randint(-B, B) if n <= 80000 else rng.randint(-99, 999)
    a = [v] * n
elif mode == "topdup":
    top = rng.randint(0, 999)
    a = [top if rng.random() < 0.25 else rng.randint(-99, top) for _ in range(n)]
elif mode == "wide":
    a = [rng.randint(-99, 999) for _ in range(n)]
elif mode == "rising":
    a = sorted(rng.randint(-50, 50) for _ in range(n))
else:
    a = [rng.randint(-B, B) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
