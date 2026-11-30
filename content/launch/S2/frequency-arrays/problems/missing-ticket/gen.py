# Args: seed n [mode]. Prints one test: n, then the tickets 1..n without one of them, shuffled.
# Modes: random (default), last (ticket n is missing), first (ticket 1 is missing),
#        sorted (random missing ticket, the rest in increasing order).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
if mode == "last":
    lost = n
elif mode == "first":
    lost = 1
else:
    lost = rng.randint(1, n)
tickets = [t for t in range(1, n + 1) if t != lost]
if mode != "sorted":
    rng.shuffle(tickets)
print(n)
print(" ".join(map(str, tickets)))
