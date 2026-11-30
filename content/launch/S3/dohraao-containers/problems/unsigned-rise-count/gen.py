# Args: seed q total mode. Prints one test: q sheets with about `total` readings in all.
# Each sheet is 1 line: k, then k readings. Modes:
#   random  - k from 0 to 8, readings 0..10^9
#   flat    - readings 1..3, so equal neighbours are common (catches <= instead of <)
#   empties - about half the sheets are empty, the rest have 1 to 3 readings
#   ones    - every sheet has 0 or 1 readings: every answer is 0
#   up      - sheets that rise all the way, with borders that also rise (catches counting across sheets)
#   long    - a few long sheets, readings 0..999999
import random
import sys

args = sys.stdin.readline().split()
seed, q, total = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
lo, hi = {"flat": (1, 3), "long": (0, 999999), "up": (0, 999999)}.get(mode, (0, 10**9))
left = total
sheets = []
base = 0
for j in range(q):
    if mode == "empties":
        k = 0 if rng.random() < 0.5 else rng.randint(1, 3)
    elif mode == "ones":
        k = rng.randint(0, 1)
    elif mode == "long":
        k = rng.randint(0, 2 * total // max(1, q))
    elif mode == "up":
        k = rng.randint(0, 2 * total // max(1, q))
    else:
        k = rng.randint(0, min(8, 2 * total // max(1, q)))
    k = max(0, min(k, left))
    left -= k
    if mode == "up":
        a = []
        for _ in range(k):
            base += rng.randint(1, 3)
            a.append(base % 1000000)
    else:
        a = [rng.randint(lo, hi) for _ in range(k)]
    sheets.append(a)
if q > 1 and all(sheets):
    sheets[rng.randrange(q)] = []
print(q)
print("\n".join(" ".join(map(str, [len(a)] + a)) for a in sheets))
