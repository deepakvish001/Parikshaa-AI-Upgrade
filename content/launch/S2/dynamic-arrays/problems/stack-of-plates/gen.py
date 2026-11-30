# Args: seed q hi [mode]. Prints one test: q operations, plate numbers in 1..hi.
# Modes: random (default: about half push), pushheavy (about 70% push, the stack grows tall),
#        emptyheavy (about 25% push, so pop and top often meet an empty stack),
#        emptyfirst (like random, but the first operations are pop and top on the empty stack).
import random
import sys

args = sys.stdin.readline().split()
seed, q, hi = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
p_push = {"pushheavy": 0.7, "emptyheavy": 0.25}.get(mode, 0.5)
ops = []
if mode == "emptyfirst":
    ops += ["pop", "top", "size"][: min(3, q)]
while len(ops) < q:
    r = rng.random()
    if r < p_push:
        ops.append(f"push {rng.randint(1, hi)}")
    else:
        ops.append(rng.choice(["pop", "pop", "top", "top", "size"]))
if all(o.startswith("push") for o in ops):
    ops[-1] = "size"
print(q)
print("\n".join(ops))
