# Args: seed n q lo hi [mode]. Prints one test: "n q", the n starting values, then q operations.
# Every operation is valid for the length at that moment ("D" only when the shelf is not empty).
# Modes: random (default: about 40% I, 40% D, 20% R at random places),
#        front (inserts and deletes at place 1: the most shifting),
#        end (inserts at place len + 1 and deletes at place len),
#        drain (mostly deletes, so the shelf often runs empty), rev (many R between size changes).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
a = [rng.randint(lo, hi) for _ in range(n)]
weights = {"random": (40, 40, 20), "front": (75, 20, 5), "end": (50, 40, 10), "drain": (8, 82, 10), "rev": (30, 30, 40)}[mode]
ops = []
length = n
for _ in range(q):
    r = rng.randint(1, 100)
    if r <= weights[0] or (r <= weights[0] + weights[1] and length == 0):
        kind = "I"
    elif r <= weights[0] + weights[1]:
        kind = "D"
    else:
        kind = "R"
    if kind == "I":
        p = 1 if mode == "front" else length + 1 if mode == "end" else rng.randint(1, length + 1)
        ops.append(f"I {p} {rng.randint(lo, hi)}")
        length += 1
    elif kind == "D":
        p = 1 if mode == "front" else length if mode == "end" else rng.randint(1, length)
        ops.append(f"D {p}")
        length -= 1
    else:
        ops.append("R")
print(n, q)
print(" ".join(map(str, a)))
print("\n".join(ops))
