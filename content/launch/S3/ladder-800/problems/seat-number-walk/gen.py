# Args: seed t mode. Prints one test: t, then t lines "w a b".
# Modes:
#   small - w from 1 to 6, seats from 1 to 40 (the brute checks it)
#   many  - w from 1 to 10, seats from 1 to 100: many short questions
#   rowend- 1 of the 2 seats is at the right end of its row (a multiple of w), the other
#           is not; breaks reading the numbers from 0
#   big   - w and seats up to 10^9
#   w1    - w = 1: 1 seat per row
#   wbig  - w close to 10^9: almost everything in row 1
#   same  - a = b
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
LIM = 10 ** 9

lines = [str(t)]
for _ in range(t):
    if mode == "small":
        w, a, b = rng.randint(1, 6), rng.randint(1, 40), rng.randint(1, 40)
    elif mode == "many":
        w, a, b = rng.randint(1, 10), rng.randint(1, 100), rng.randint(1, 100)
    elif mode == "rowend":
        w = rng.choice([2, 3, 7, 10, 1000, rng.randint(2, 10 ** 5)])
        a = w * rng.randint(1, LIM // w)
        b = rng.randint(1, LIM)
        while b % w == 0:
            b = rng.randint(1, LIM)
        if rng.random() < 0.5:
            a, b = b, a
    elif mode == "w1":
        w, a, b = 1, rng.randint(1, LIM), rng.randint(1, LIM)
    elif mode == "wbig":
        w, a, b = rng.randint(LIM - 10, LIM), rng.randint(1, LIM), rng.randint(1, LIM)
    elif mode == "same":
        w = rng.randint(1, LIM)
        a = rng.randint(1, LIM)
        b = a
    else:  # big
        w = rng.choice([rng.randint(1, 100), rng.randint(1, 10 ** 5), rng.randint(1, LIM)])
        a, b = rng.randint(1, LIM), rng.randint(1, LIM)
    lines.append(f"{w} {a} {b}")
print("\n".join(lines))
