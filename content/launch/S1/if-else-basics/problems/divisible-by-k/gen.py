# Args: seed alo ahi klo khi [mode]. Prints "a k" with a in alo..ahi and k in klo..khi.
# Modes: range (default), div (k divides a), off (k does not divide a), edges (a is alo or ahi, k is klo or khi).
import random
import sys

args = sys.stdin.readline().split()
seed, alo, ahi, klo, khi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)
while True:
    if mode == "edges":
        a, k = rng.choice([alo, ahi]), rng.choice([klo, khi])
    else:
        a, k = rng.randint(alo, ahi), rng.randint(klo, khi)
        if mode == "div":
            a = a // k * k
            if a < alo:
                a += k
            if a > ahi:
                continue
        if mode == "off" and a % k == 0:
            continue
    break
print(a, k)
