# Args: seed clo chi alo ahi [mode]. Prints "C a b" with C in clo..chi, a in alo..ahi and 0 <= b < a.
# Modes: range (default), edges (C and a at their ends, b is 0 or a - 1), exact (C is a multiple of a - b),
# still (b = 0, no outflow), slow (b = a - 1, the net rate is 1), short (the answer has minutes below 10 after the hours).
import random
import sys

args = sys.stdin.readline().split()
seed, clo, chi, alo, ahi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)
a = rng.randint(alo, ahi)
b = rng.randint(0, a - 1)
C = rng.randint(clo, chi)
if mode == "edges":
    C = rng.choice([clo, chi])
    a = rng.choice([alo, ahi])
    b = rng.choice([0, a - 1])
elif mode == "exact":
    net = a - b
    k = rng.randint(max(1, (clo + net - 1) // net), max(1, chi // net))
    C = min(max(k * net, clo), chi)
elif mode == "still":
    b = 0
elif mode == "slow":
    b = a - 1
elif mode == "short":
    net = a - b
    hours = rng.randint(0, max(0, chi // net // 60 - 1))
    mins = hours * 60 + rng.randint(1, 9)
    C = min(max(mins * net - rng.randint(0, net - 1), clo), chi)
print(C, a, b)
