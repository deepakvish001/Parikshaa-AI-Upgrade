# Args: seed n mode. Prints one test: "n", then the n - 1 steps on 1 line.
# Modes:
#   small  - steps from -10 to 10 (the brute force checks these)
#   random - steps anywhere in -2147483647..2147483647
#   big    - steps from 2147483647 - 10^5 to 2147483647: idx + s passes 2^31 - 1
#   neg    - steps from -2147483647 to -1
#   zeros  - mostly 0 and 1, so the holder leaves at once and wrap-around after a
#            removal at the end of the list happens often
#   multi  - steps that are exact multiples of the current circle size, plus or minus 1
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
B = 2147483647
s = []
for j in range(n - 1):
    m = n - j
    if mode == "small":
        v = rng.randint(-10, 10)
    elif mode == "big":
        v = rng.randint(B - 10**5, B)
    elif mode == "neg":
        v = -rng.randint(1, B)
    elif mode == "zeros":
        v = rng.choice([0, 0, 0, 1, -1, m - 1])
    elif mode == "multi":
        k = rng.randint(1, B // m)
        v = rng.choice([-1, 1]) * (k * m + rng.choice([-1, 0, 1]))
        v = max(-B, min(B, v))
    else:
        v = rng.randint(-B, B)
    s.append(v)
print(n)
print(" ".join(map(str, s)))
