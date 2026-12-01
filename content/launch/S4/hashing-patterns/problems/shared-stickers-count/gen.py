# Args: seed n m maxv mode. Prints one test: "n m", then Riya's n sticker ids, then Kabir's m ids.
# Size note: the statement allows n, m up to 10^5 and ids up to 10^9, but 2 * 10^5 ids of 11 bytes
# would pass the 900 KB test cap. So the tests with n = m = 10^5 use maxv <= 999 (at most 4 bytes
# per id), and the tests with ids up to 10^9 use n + m up to 7 * 10^4.
# Modes:
#   random  - both lists uniform in 1..maxv
#   disjoint- Riya has only odd ids, Kabir only even ids: the answer is 0
#   shuffle - Kabir's list is Riya's list shuffled (m = n): the answer is n
#   heavyA  - Riya has many copies of a few ids, Kabir has those ids only a few times
#   heavyB  - the same with the roles swapped
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def heavy(cnt, pool):
    return [rng.choice(pool) for _ in range(cnt)]


if mode == "disjoint":
    a = [2 * rng.randint(0, (maxv - 1) // 2) + 1 for _ in range(n)]
    b = [2 * rng.randint(1, max(1, maxv // 2)) for _ in range(m)]
elif mode == "shuffle":
    a = [rng.randint(1, maxv) for _ in range(n)]
    b = a[:]
    rng.shuffle(b)
    m = n
elif mode in ("heavyA", "heavyB"):
    pool = [rng.randint(1, maxv) for _ in range(rng.randint(1, 4))]
    many = heavy(n if mode == "heavyA" else m, pool)
    # the other list: each pool id a few times, the rest random
    few = [rng.choice(pool) if rng.random() < 0.1 else rng.randint(1, maxv) for _ in range(m if mode == "heavyA" else n)]
    a, b = (many, few) if mode == "heavyA" else (few, many)
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
    b = [rng.randint(1, maxv) for _ in range(m)]
print(n, m)
print(" ".join(map(str, a)))
print(" ".join(map(str, b)))
