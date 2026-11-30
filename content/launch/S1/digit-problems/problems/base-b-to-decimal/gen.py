# Args: seed b digits [mode]. Prints "b x": a base b (2..10) and a number x written in base b.
# b = 0 picks a random base from 2 to 10. digits (1..18) is the number of digits of x.
# Modes: any (default, random digits), max (every digit is b - 1), pow (1 then zeros), zeros (many zeros inside).
import random
import sys

args = sys.stdin.readline().split()
seed, b, d = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "any"
rng = random.Random(seed)
if b == 0:
    b = rng.randint(2, 10)
if mode == "max":
    digs = [b - 1] * d
elif mode == "pow":
    digs = [1] + [0] * (d - 1)
elif mode == "zeros":
    digs = [rng.randint(1, b - 1)] + [0 if rng.random() < 0.6 else rng.randint(1, b - 1) for _ in range(d - 1)]
else:
    digs = [rng.randint(1, b - 1) if d > 1 else rng.randint(0, b - 1)] + [rng.randint(0, b - 1) for _ in range(d - 1)]
print(b, "".join(str(v) for v in digs))
