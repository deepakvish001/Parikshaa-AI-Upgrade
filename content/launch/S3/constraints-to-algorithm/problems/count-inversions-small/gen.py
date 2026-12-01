# Args: seed n mode. Prints one test.
# Modes:
#   small  - tokens 1..6, many repeats (brute can check it)
#   random - tokens anywhere in 1..10^9
#   dup    - tokens 1..3 only: most pairs are equal (breaks counting a_i >= a_j)
#   desc   - strictly decreasing tokens: every pair is out of order (the largest answer)
#   asc    - increasing tokens: no pair is out of order
#   same   - every token equal: answer 0
#   nearly - increasing tokens with a few random swaps
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
TOP = 10 ** 9

if mode == "small":
    a = [rng.randint(1, 6) for _ in range(n)]
elif mode == "dup":
    a = [rng.randint(1, 3) for _ in range(n)]
elif mode == "desc":
    a = sorted(rng.sample(range(1, TOP + 1), n), reverse=True)
elif mode == "asc":
    a = sorted(rng.randint(1, TOP) for _ in range(n))
elif mode == "same":
    a = [rng.randint(1, TOP)] * n
elif mode == "nearly":
    a = sorted(rng.sample(range(1, TOP + 1), n))
    for _ in range(max(1, n // 50)):
        i, j = rng.randrange(n), rng.randrange(n)
        a[i], a[j] = a[j], a[i]
else:
    a = [rng.randint(1, TOP) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
