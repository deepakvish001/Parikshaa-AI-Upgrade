# Args: seed k mode. Prints one test: "k", then 2^k strengths on 1 line.
# Modes:
#   random - strengths anywhere in 1..10^9
#   small  - strengths 1..6, so ties come up in almost every round
#   equal  - every strength the same, so every match is a tie
#   rising - strengths go up with the number (each later player is stronger)
#   falling- strengths go down with the number: the tiredness rule decides a lot
#   tired  - player 1 is the strongest by a little, everyone else close to him
import random
import sys

args = sys.stdin.readline().split()
seed, k = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
n = 1 << k
V = 10**9
if mode == "small":
    s = [rng.randint(1, 6) for _ in range(n)]
elif mode == "equal":
    v = rng.randint(1, V)
    s = [v] * n
elif mode == "rising":
    s = sorted(rng.randint(1, V) for _ in range(n))
elif mode == "falling":
    s = sorted((rng.randint(1, V) for _ in range(n)), reverse=True)
elif mode == "tired":
    s = [rng.randint(V - V // 3, V - 1) for _ in range(n)]
    s[0] = V
else:
    s = [rng.randint(1, V) for _ in range(n)]
print(k)
print(" ".join(map(str, s)))
