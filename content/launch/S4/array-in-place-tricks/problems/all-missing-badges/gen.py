# Args: seed n mode. Prints one test: "n", then n badge numbers b[1..n], each from 1 to n.
# Size note: n is at most 10^5, so the input (at most 7 bytes per number) stays under 700 KB,
# and so does the output (at most n - 1 missing numbers).
# Modes:
#   random  - every badge uniform in 1..n (about n / e numbers are missing)
#   perm    - a permutation: nothing is missing, the answer is NONE
#   same    - every badge has the same number: n - 1 numbers are missing (the slow scan does n^2 work)
#   half    - n // 2 numbers, each on 2 badges (one extra copy if n is odd): about half are missing
#   few     - a permutation, then 3 badges overwritten with copies of other badges
#   even    - every number that appears is on 2 or 4 badges (a sign flip per sighting flips back)
#   lowhalf - badges only use 1..ceil(n / 2), so the whole upper half is missing
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)

if mode == "perm":
    b = list(range(1, n + 1))
    rng.shuffle(b)
elif mode == "same":
    b = [rng.randint(1, n)] * n
elif mode == "half":
    vals = rng.sample(range(1, n + 1), max(1, n // 2))
    b = vals + vals
    while len(b) < n:
        b.append(vals[0])
    b = b[:n]
    rng.shuffle(b)
elif mode == "few":
    b = list(range(1, n + 1))
    rng.shuffle(b)
    for _ in range(3):
        b[rng.randrange(n)] = b[rng.randrange(n)]
elif mode == "even":
    b = []
    pool = list(range(1, n + 1))
    rng.shuffle(pool)
    k = 0
    while len(b) < n:
        c = 4 if rng.random() < 0.3 else 2
        c = min(c, n - len(b))
        if c % 2 == 1:
            c = 1
        b.extend([pool[k]] * c)
        k += 1
    rng.shuffle(b)
elif mode == "lowhalf":
    top = (n + 1) // 2
    b = [rng.randint(1, top) for _ in range(n)]
else:
    b = [rng.randint(1, n) for _ in range(n)]
print(n)
print(" ".join(map(str, b)))
