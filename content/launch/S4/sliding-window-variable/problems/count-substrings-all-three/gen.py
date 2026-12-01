# Args: seed n mode p. Prints one test: n, then a string of n bulbs over R, G, B.
# A string of n characters is n + 1 bytes, so n = 5 * 10^5 (the limit) fits the input cap.
# mode:
#   rand     - each bulb uniform from R, G, B
#   rare     - one colour (chosen at random) appears with chance p per 10000, the others are uniform
#   lastone  - R and G only, then 1 B among the last p bulbs (p >= 1): almost every walk of a slow
#              solution goes to the end
#   firstone - 1 B among the first p bulbs, then R and G only
#   runs     - runs of 1..p equal bulbs, each run's colour uniform
#   two      - only R and G: the answer is 0
#   single   - one colour only: the answer is 0
#   cycle    - R G B R G B ...: every piece of 3 or more holds all 3
#   order    - n/3 R, then n/3 G, then the rest B: few pieces hold all 3, each very long
import random
import sys

args = sys.stdin.readline().split()
seed, n, mode = int(args[0]), int(args[1]), args[2]
p = int(args[3]) if len(args) > 3 else 100
rng = random.Random(seed)
C = "RGB"

if mode == "rand":
    s = [rng.choice(C) for _ in range(n)]
elif mode == "rare":
    c = rng.choice(C)
    others = [x for x in C if x != c]
    s = [c if rng.randrange(10000) < p else rng.choice(others) for _ in range(n)]
elif mode == "lastone":
    s = [rng.choice("RG") for _ in range(n)]
    s[n - rng.randint(1, min(p, n))] = "B"
elif mode == "firstone":
    s = [rng.choice("RG") for _ in range(n)]
    s[rng.randint(0, min(p, n) - 1)] = "B"
elif mode == "runs":
    s = []
    while len(s) < n:
        s += [rng.choice(C)] * rng.randint(1, p)
    s = s[:n]
elif mode == "two":
    s = [rng.choice("RG") for _ in range(n)]
elif mode == "single":
    s = [rng.choice(C)] * n
elif mode == "cycle":
    s = [C[i % 3] for i in range(n)]
elif mode == "order":
    a = n // 3
    s = ["R"] * a + ["G"] * a + ["B"] * (n - 2 * a)
else:
    raise SystemExit("unknown mode " + mode)
sys.stdout.write(f"{n}\n" + "".join(s) + "\n")
