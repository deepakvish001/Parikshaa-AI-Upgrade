# Args: seed n mode. Prints one input: "n k", then n needs.
# Modes:
#   small     - n up to 8, k up to 4, needs up to 12 (the brute simulates these)
#   multiples - many needs that are exact multiples of k, next to multiples plus 1
#   big       - k = 1 and needs near 10^9: a literal simulation never ends
#   same      - every need in the same round: the answer is 1 2 3 ... n
#   bigk      - k up to 10^9: most people finish in round 1
#   random    - random k and needs
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
TOP = 10**9

if mode == "small":
    n = rng.randint(1, 8)
    k = rng.randint(1, 4)
    a = [rng.randint(1, 12) for _ in range(n)]
elif mode == "multiples":
    k = rng.randint(2, 1000)
    a = []
    for _ in range(n):
        m = rng.randint(1, 50) * k
        a.append(min(TOP, m + rng.choice([0, 0, 1, -1 if m > 1 else 0])))
elif mode == "big":
    k = 1
    a = [rng.randint(TOP - 10**6, TOP) for _ in range(n)]
elif mode == "same":
    k = rng.randint(10**6, 10**7)
    r = rng.randint(1, 50)
    a = [rng.randint((r - 1) * k + 1, r * k) for _ in range(n)]
elif mode == "bigk":
    k = rng.randint(TOP // 2, TOP)
    a = [rng.randint(1, TOP) for _ in range(n)]
else:
    k = rng.randint(1, 10**6)
    a = [rng.randint(1, TOP) for _ in range(n)]
print(n, k)
print(" ".join(map(str, a)))
