# Args: seed q mode. Prints one test.
# Modes: random (add, undo and last mixed), undoheavy (many undo, often on an empty log),
# grow (mostly add, then undo and last near the end), empty (the log is often empty when last comes),
# zigzag (add, last, undo, last repeated).
# The last operation is always last, so the output is never empty. Values: 1..10^6.
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def val():
    return rng.randint(1, 10**6) if rng.random() < 0.5 else rng.randint(1, 1000)


ops = []
for i in range(q - 1):
    if mode == "undoheavy":
        r = rng.random()
        ops.append(f"add {val()}" if r < 0.3 else ("undo" if r < 0.75 else "last"))
    elif mode == "grow":
        if i < (q - 1) * 3 // 4:
            ops.append(f"add {val()}" if rng.random() < 0.9 else "last")
        else:
            ops.append("undo" if rng.random() < 0.6 else "last")
    elif mode == "empty":
        r = rng.random()
        ops.append(f"add {val()}" if r < 0.2 else ("undo" if r < 0.6 else "last"))
    elif mode == "zigzag":
        ops.append([f"add {val()}", "last", "undo", "last"][i % 4])
    else:
        r = rng.random()
        ops.append(f"add {val()}" if r < 0.45 else ("undo" if r < 0.7 else "last"))
ops.append("last")
print(q)
print("\n".join(ops))
