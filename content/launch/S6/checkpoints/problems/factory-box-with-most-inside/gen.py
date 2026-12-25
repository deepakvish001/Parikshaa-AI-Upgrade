import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == 0:
    pairs = rng.randint(1, 10)
else:
    pairs = 100000
open_left, depth, out = pairs, 0, []
lean = rng.choice([0.35, 0.5, 0.65])
while open_left or depth:
    if open_left and (depth == 0 or rng.random() < lean):
        out.append("(")
        open_left -= 1
        depth += 1
    else:
        out.append(")")
        depth -= 1
if mode == 2:
    out = ["("] * pairs + [")"] * pairs
print("".join(out))
