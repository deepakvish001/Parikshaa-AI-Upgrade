# Args: seed n mode. Prints one test.
# Modes: random (-2*10^9..2*10^9), small (-5..5, many repeats), extreme (values near +-2*10^9 only),
# asc (already ascending), desc (already descending), same (one value n times),
# split (half near +2*10^9, half near -2*10^9, shuffled: the case where y - x overflows).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 2 * 10**9
if mode == "small":
    a = [rng.randint(-5, 5) for _ in range(n)]
elif mode == "extreme":
    a = [rng.choice([M - rng.randint(0, 3), -M + rng.randint(0, 3)]) for _ in range(n)]
elif mode == "same":
    v = rng.randint(-M, M)
    a = [v] * n
elif mode == "split":
    a = [M - rng.randint(0, 10**6) if i % 2 == 0 else -M + rng.randint(0, 10**6) for i in range(n)]
    rng.shuffle(a)
else:
    a = [rng.randint(-M, M) for _ in range(n)]
    if mode == "asc":
        a.sort()
    elif mode == "desc":
        a.sort(reverse=True)
print(n)
print(" ".join(map(str, a)))
