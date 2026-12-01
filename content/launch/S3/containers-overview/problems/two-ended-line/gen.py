# Args: seed q mode. Prints one test.
# Modes: random (all 4 operations, x up to 10^9), small (all 4 operations, x 1..99),
# front (almost only pf with x 1..9, a few pops at the end: the list grows to about q items at the front),
# queue (pb then of: the line works as a queue), stack (pf then of: the line works as a stack),
# empty (many pops on an empty line).
# The last operation is always a pop, so at least 1 line is printed.
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def val():
    if mode == "random":
        return rng.randint(1, 10**9)
    if mode == "front":
        return rng.randint(1, 9)
    return rng.randint(1, 99)


ops = []
size = 0
for i in range(q - 1):
    if mode == "front":
        op = "pf" if i < q - 1 - min(50, q // 10) else rng.choice(["of", "ob"])
    elif mode == "queue":
        op = "pb" if rng.random() < 0.55 else "of"
    elif mode == "stack":
        op = "pf" if rng.random() < 0.55 else "of"
    elif mode == "empty":
        op = rng.choice(["pf", "pb"]) if rng.random() < 0.25 else rng.choice(["of", "ob"])
    else:
        op = rng.choice(["pf", "pb"]) if rng.random() < 0.55 else rng.choice(["of", "ob"])
    ops.append(f"{op} {val()}" if op in ("pf", "pb") else op)
ops.append(rng.choice(["of", "ob"]))
print(q)
print("\n".join(ops))
