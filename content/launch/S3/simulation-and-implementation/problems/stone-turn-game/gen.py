# Args: seed n mode. Prints one input: n, then n pile sizes (1 <= a_i <= 10^18).
# Modes:
#   small  - n from 1 to 7, piles from 1 to 40, many ties (the brute checks these)
#   ones   - n piles of 1 marble: n turns, all in the final left-to-right phase
#   maxall - n piles of 10^18: 60 * n turns, every turn a tie
#   ties   - piles drawn from 3 values, so the tie rule decides almost every turn
#   pow    - powers of 2 and 1 less than them: the turn count jumps at 2^k
#   random - random bit length from 1 to 60, then a random value of that length
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
MAX = 10**18


def rand_len():
    b = rng.randint(1, 60)
    return min(MAX, rng.randint(1 << (b - 1), (1 << b) - 1))


if mode == "small":
    n = rng.randint(1, 7)
    pool = [rng.randint(1, 40) for _ in range(3)]
    a = [rng.choice(pool) if rng.random() < 0.5 else rng.randint(1, 40) for _ in range(n)]
elif mode == "ones":
    a = [1] * n
elif mode == "maxall":
    a = [MAX] * n
elif mode == "ties":
    pool = [rand_len() for _ in range(3)]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "pow":
    a = []
    for _ in range(n):
        k = rng.randint(1, 59)
        a.append((1 << k) - rng.randint(0, 1))
else:
    a = [rand_len() for _ in range(n)]
print(len(a))
print(" ".join(map(str, a)))
