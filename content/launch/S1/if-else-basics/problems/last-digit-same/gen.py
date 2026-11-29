# Args: seed alo ahi blo bhi [mode]. Prints "a b" with a in alo..ahi and b in blo..bhi.
# Modes: range (default), same (the last digits of abs(a) and abs(b) match), diff (they do not match),
# edges (each is at its min or max).
import random
import sys

args = sys.stdin.readline().split()
seed, alo, ahi, blo, bhi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)
while True:
    if mode == "edges":
        a, b = rng.choice([alo, ahi]), rng.choice([blo, bhi])
    else:
        a, b = rng.randint(alo, ahi), rng.randint(blo, bhi)
        if mode == "same":
            sign = -1 if b < 0 else 1
            b = sign * (abs(b) // 10 * 10 + abs(a) % 10)
            if not blo <= b <= bhi:
                continue
        if mode == "diff" and abs(a) % 10 == abs(b) % 10:
            continue
    break
print(a, b)
