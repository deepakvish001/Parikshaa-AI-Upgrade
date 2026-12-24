import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode = A[1], A[2]
if mode == "letters":
    out = [rng.choice("abcdefgh") for _ in range(n)]
else:
    weights = {"mixed": [70, 20, 10], "erase": [45, 53, 2], "rare": [999, 1, 0]}[mode]
    out = []
    for _ in range(n):
        kind = rng.choices([0, 1, 2], weights)[0]
        out.append(rng.choice("abcdefgh") if kind == 0 else "<" if kind == 1 else "!")
print("".join(out))
