# Args: seed t [mode]. Prints one test: t strings of printable characters (codes 33..126), length 1..20.
# Kinds: valid (a correct roll number), lower (branch in small letters), short (the first 1..6 characters
# of a valid roll), long (a valid roll with extra characters), swap (a digit and a letter place broken),
# random (any characters). Modes: mix (default, all kinds) or one kind only.
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "mix"
rng = random.Random(seed)
DIG = "0123456789"
UP = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
PRINT = [chr(x) for x in range(33, 127)]


def valid():
    return "".join(rng.choice(DIG) for _ in range(2)) + "".join(rng.choice(UP) for _ in range(2)) + "".join(rng.choice(DIG) for _ in range(3))


lines = [str(t)]
for _ in range(t):
    kind = mode if mode != "mix" else rng.choice(["valid", "valid", "lower", "short", "long", "swap", "random"])
    v = valid()
    if kind == "valid":
        s = v
    elif kind == "lower":
        i = rng.choice([2, 3])
        s = v[:i] + v[i].lower() + v[i + 1:]
    elif kind == "short":
        s = v[:rng.randint(1, 6)]
    elif kind == "long":
        s = v + "".join(rng.choice(DIG + UP) for _ in range(rng.randint(1, 13)))
    elif kind == "swap":
        i = rng.randrange(7)
        s = v[:i] + (rng.choice(UP) if i not in (2, 3) else rng.choice(DIG)) + v[i + 1:]
    else:
        s = "".join(rng.choice(PRINT) for _ in range(rng.randint(1, 20)))
    lines.append(s)
print("\n".join(lines))
