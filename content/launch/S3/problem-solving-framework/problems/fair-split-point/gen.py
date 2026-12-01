# Args: seed n mode. Prints one test: "n", then n daily results on 1 line.
# Modes:
#   small  - results from -10 to 10 (the brute checks these)
#   random - results anywhere in -10^9..10^9
#   big    - results in 10^9 - 1000 .. 10^9: every sum passes 2^31 from 3 days on
#   ends   - a huge gain on day 1 and a huge loss on day n, small days between, so
#            giving 1 partner nothing would look best (an empty side is not allowed)
#   zeros  - mostly 0 days, so many splits tie and the first one must be printed
#   neg    - mostly losses
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
V = 10**9
if mode == "small":
    a = [rng.randint(-10, 10) for _ in range(n)]
elif mode == "big":
    a = [rng.randint(V - 1000, V) for _ in range(n)]
elif mode == "ends":
    a = [rng.randint(-5, 5) for _ in range(n)]
    big = rng.randint(V - 10**6, V)
    a[0] = big
    a[-1] = -big
elif mode == "zeros":
    a = [0 if rng.random() < 0.8 else rng.choice([-1, 1]) * rng.randint(1, 3) for _ in range(n)]
elif mode == "neg":
    a = [-rng.randint(0, V) if rng.random() < 0.8 else rng.randint(0, V) for _ in range(n)]
else:
    a = [rng.randint(-V, V) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
