# Args: seed [mode]. Prints "a b", 2 moves, each one of R, P, S.
# Modes: any (default), draw (a == b), first (the first player wins), second (the second player wins).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
beats = {"R": "S", "P": "R", "S": "P"}
while True:
    a, b = rng.choice("RPS"), rng.choice("RPS")
    if mode == "draw" and a != b:
        continue
    if mode == "first" and beats[a] != b:
        continue
    if mode == "second" and beats[b] != a:
        continue
    break
print(a, b)
