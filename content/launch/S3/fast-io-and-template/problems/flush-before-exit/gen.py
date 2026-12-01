# Args: seed q mode. Prints one test: q, then q queries ("1 x" or "2"). The first query is "1 x".
# Modes:
#   small  - x from 1 to 9, about 1 query in 3 is "2" (many ties; the brute checks these)
#   random - x from 1 to 10^9
#   big    - x close to 10^9 (an int total wraps after 3 days)
#   ties   - x from only 3 values, so the best day is often tied
#   rising - x grows every day, so the best day changes every day
#   asks   - 1 day in 10, the rest are "2" (many lines with 2 numbers)
#   many   - x from 1 to 99 (the largest q that keeps input and output under 1 MiB)
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
B = 10**9
ask_share = {"asks": 0.9, "small": 0.33}.get(mode, 0.2)
lines = [str(q)]
day = 0
vals = [rng.randint(1, B) for _ in range(3)]
for i in range(q):
    if i > 0 and rng.random() < ask_share:
        lines.append("2")
        continue
    day += 1
    if mode == "small":
        x = rng.randint(1, 9)
    elif mode == "big":
        x = rng.randint(B - 1000, B)
    elif mode == "ties":
        x = rng.choice(vals)
    elif mode == "rising":
        x = min(B, day * 7 + rng.randint(0, 6))
    elif mode == "many":
        x = rng.randint(1, 99)
    else:
        x = rng.randint(1, B)
    lines.append(f"1 {x}")
print("\n".join(lines))
