# Args: seed q maxx mode. Prints one test: q, then q lines "op x" with op one of + - *.
# Size note: a line "* 1000000000000000000" is 22 bytes, so q = 4 * 10^4 such lines is about
# 880 KB, just under the 900 KB test cap. That is why the statement stops q at 4 * 10^4.
# Modes:
#   random - every op uniform among + - *, x uniform in 0..maxx
#   big    - every x in maxx - 10^6 .. maxx (with maxx = 10^18 every x has 19 digits)
#   minus  - 70% of the ops are "-", so the value keeps dropping below 0
#   mulbig - "+ small" and "* big x" in turns: v * x is near 10^27 if x is not reduced first
#   nearm  - x is 0, 1, M - 1, M, M + 1, 2M, a multiple of M plus a little, or 10^18
#   zero   - like random, but now and then "* k·M" sends the value to exactly 0
#   allmax - every line is "* 10^18" or "- 10^18" or "+ 10^18" (the largest input)
import random
import sys

M = 1000000007
args = sys.stdin.readline().split()
seed, q, maxx = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
ops = []


def near_m():
    k = rng.randint(1, 10**9)
    return rng.choice([0, 1, M - 1, M, M + 1, 2 * M, k * M, k * M + rng.randint(1, 9), 10**18])


for i in range(q):
    if mode == "big":
        op, x = rng.choice("+-*"), rng.randint(max(0, maxx - 10**6), maxx)
    elif mode == "minus":
        op = "-" if rng.random() < 0.7 else rng.choice("+*")
        x = rng.randint(0, maxx)
    elif mode == "mulbig":
        if i % 2 == 0:
            op, x = "+", rng.randint(1, 10**9)
        else:
            op, x = "*", rng.randint(max(0, maxx // 2), maxx)
    elif mode == "nearm":
        op, x = rng.choice("+-*"), min(near_m(), maxx)
    elif mode == "zero":
        if rng.random() < 0.05:
            op, x = "*", M * rng.randint(0, min(10**9, maxx // M))
        else:
            op, x = rng.choice("+-*"), rng.randint(0, maxx)
    elif mode == "allmax":
        op, x = rng.choice("+-**"), 10**18
    else:
        op, x = rng.choice("+-*"), rng.randint(0, maxx)
    ops.append(f"{op} {x}")
print(q)
print("\n".join(ops))
