# Args: seed t [mode]. Prints one test.
# Modes: random (default, any code 33..126), letters (A-Z and a-z), upper (A-Z only), lower (a-z only),
#        digits ('0'..'9'), edges (the characters next to the letter groups: @ [ ` { and the group ends).
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
UPPER = [chr(x) for x in range(65, 91)]
LOWER = [chr(x) for x in range(97, 123)]
pools = {
    "random": [chr(x) for x in range(33, 127)],
    "letters": UPPER + LOWER,
    "upper": UPPER,
    "lower": LOWER,
    "digits": [chr(x) for x in range(48, 58)],
    "edges": list("@[`{AZaz09!~/:"),
}
pool = pools[mode]
lines = [str(t)] + [rng.choice(pool) for _ in range(t)]
print("\n".join(lines))
