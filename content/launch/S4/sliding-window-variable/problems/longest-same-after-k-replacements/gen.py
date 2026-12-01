# Args: seed n k m mode. Prints one test: "n k", then a string of n uppercase letters (bead colours).
# The colours come from the first m letters A.. (1 <= m <= 26). k is used as given, but capped at n.
# Size: n = 2 * 10^5 letters is about 200 KB, under the 900 KB cap.
# Modes:
#   random - every bead uniform among the m colours
#   runs   - runs of one colour with random lengths 1..30
#   one    - every bead is A
#   mostly - each bead is A with probability 0.7, else a random colour (long answers)
#   alt    - the 2 colours A and B alternate (every block needs about half repainted)
#   blocks - long blocks of A (length 50..500) separated by short runs of other colours
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, m = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
colours = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[:m]
k = min(k, n)

if mode == "one":
    s = "A" * n
elif mode == "runs":
    out = []
    while len(out) < n:
        out.extend(rng.choice(colours) * rng.randint(1, 30))
    s = "".join(out[:n])
elif mode == "mostly":
    s = "".join("A" if rng.random() < 0.7 else rng.choice(colours) for _ in range(n))
elif mode == "alt":
    s = "".join("AB"[i % 2] for i in range(n))
elif mode == "blocks":
    out = []
    while len(out) < n:
        out.extend("A" * rng.randint(50, 500))
        out.extend(rng.choice(colours) for _ in range(rng.randint(1, 8)))
    s = "".join(out[:n])
else:
    s = "".join(rng.choice(colours) for _ in range(n))
print(n, k)
print(s)
