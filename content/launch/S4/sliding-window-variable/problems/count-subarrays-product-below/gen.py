# Args: seed n K maxa mode. Prints one test: "n K", then the n card multipliers a[1..n].
# Size: n = 10^5 values of at most 4 digits plus a space is at most 500 KB, under the 900 KB cap.
# Modes:
#   random - every card uniform in 1..maxa
#   ones   - every card is 1 (every block has product 1; with K >= 2 all n(n+1)/2 blocks count)
#   mix    - mostly 1s, about 1 card in 20 is uniform in 2..maxa (long windows that still move)
#   const  - every card is maxa
#   small  - every card uniform in 1..3 (medium windows)
import random
import sys

args = sys.stdin.readline().split()
seed, n, K, maxa = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "ones":
    a = [1] * n
elif mode == "mix":
    a = [rng.randint(2, max(2, maxa)) if rng.random() < 0.05 else 1 for _ in range(n)]
elif mode == "const":
    a = [maxa] * n
elif mode == "small":
    a = [rng.randint(1, min(3, maxa)) for _ in range(n)]
else:
    a = [rng.randint(1, maxa) for _ in range(n)]
print(n, K)
print(" ".join(map(str, a)))
