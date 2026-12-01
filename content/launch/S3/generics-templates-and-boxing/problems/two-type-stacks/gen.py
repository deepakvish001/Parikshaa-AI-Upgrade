# Args: seed q mode. Prints one test.
# Modes:
#   random - any operation, amounts anywhere in -10^9..10^9, names of 1..10 letters (keep q <= 50000: lines reach 17 bytes)
#   short  - amounts in -99..99, names of 1..3 letters: short lines, so q can be 10^5 and the input stays under 1 MiB
#   mixed  - pushes of both kinds first, in random order, then pops of both kinds: one shared stack mixes them up
#   empty  - mostly pops and sizes, few pushes: many pops hit an empty stack
#   deep   - q / 2 pushes of amounts, then q / 2 pops: a stack that shifts its items is O(q^2)
#   deepw  - the same with names
import random
import string
import sys

X = 10 ** 9
args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def word(lo, hi):
    return "".join(rng.choice(string.ascii_lowercase) for _ in range(rng.randint(lo, hi)))


def amount():
    if mode in ("short", "deep", "deepw"):
        return rng.randint(-99, 99)
    return rng.randint(-X, X)


def name():
    if mode in ("short", "deep", "deepw"):
        return word(1, 3)
    return word(1, 10)


ops = []
if mode in ("deep", "deepw"):
    half = q // 2
    for _ in range(half):
        ops.append(f"pushn {amount()}" if mode == "deep" else f"pushw {name()}")
    while len(ops) < q - 1:
        ops.append("popn" if mode == "deep" else "popw")
    ops.append("sizes")
elif mode == "mixed":
    half = q // 2
    for _ in range(half):
        ops.append(f"pushn {amount()}" if rng.random() < 0.5 else f"pushw {name()}")
    while len(ops) < q - 1:
        ops.append(rng.choice(["popn", "popw", "popn", "popw", "sizes"]))
    ops.append("sizes")
else:
    weights = [1, 1, 3, 3, 1] if mode == "empty" else [3, 3, 2, 2, 1]
    for _ in range(q - 1):
        op = rng.choices(["pushn", "pushw", "popn", "popw", "sizes"], weights)[0]
        if op == "pushn":
            ops.append(f"pushn {amount()}")
        elif op == "pushw":
            ops.append(f"pushw {name()}")
        else:
            ops.append(op)
    ops.append("sizes")
print(q)
print("\n".join(ops))
