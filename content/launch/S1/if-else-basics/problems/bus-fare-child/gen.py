# Args: seed alo ahi flo fhi [mode]. Prints "age f" with age in alo..ahi and f in flo..fhi.
# Modes: range (default), odd (f is odd), edges (age is alo or ahi, f is flo or fhi).
import random
import sys

args = sys.stdin.readline().split()
seed, alo, ahi, flo, fhi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)
while True:
    if mode == "edges":
        age, f = rng.choice([alo, ahi]), rng.choice([flo, fhi])
    else:
        age, f = rng.randint(alo, ahi), rng.randint(flo, fhi)
        if mode == "odd" and f % 2 == 0:
            continue
    break
print(age, f)
