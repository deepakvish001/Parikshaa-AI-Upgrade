import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: id n k hi rest [mode]. p in hi/2..hi, r in 0..rest.
# Modes: block, few, norest, rising (see below).

n, k, hi, rest = A[1], A[2], A[3], A[4]
mode = A[5] if len(A) > 5 else ""
print(n, k)
if mode == "":
    for _ in range(n):
        print(rng.randint(max(1, hi // 2), hi), rng.randint(0, min(rest, n)))
elif mode == "block":
    # a rich heat sits between two good ones and blocks them both
    for i in range(n):
        if i % 3 == 1:
            print(hi - rng.randint(0, 1000), 1)
        else:
            print(hi * 3 // 4 - rng.randint(0, 1000), 1 if i % 3 == 0 else 0)
elif mode == "few":
    # long rests, so only a few heats fit and fewer than k are swum
    for _ in range(n):
        print(rng.randint(max(1, hi // 2), hi), rng.randint(n // 4, n // 2))
elif mode == "norest":
    for _ in range(n):
        print(rng.randint(hi - 1000, hi), 0)
elif mode == "rising":
    # points rise along the meet, so the best heats are the last ones
    for i in range(n):
        print(min(hi, (i + 1) * (hi // n)), rest)
