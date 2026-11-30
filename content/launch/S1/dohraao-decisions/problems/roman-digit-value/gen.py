# Args: seed [mode]. Prints one character with code 33..126 (no space).
# Modes: any (default: a capital Roman letter, its small form, or any other character),
#        roman (always a capital Roman letter), lower (always a small Roman letter).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
roman = "IVXLCDM"
if mode == "roman":
    c = rng.choice(roman)
elif mode == "lower":
    c = rng.choice(roman.lower())
else:
    kind = rng.randint(0, 2)
    if kind == 0:
        c = rng.choice(roman)
    elif kind == 1:
        c = rng.choice(roman.lower())
    else:
        c = chr(rng.randint(33, 126))
print(c)
