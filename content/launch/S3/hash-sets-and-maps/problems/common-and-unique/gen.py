# Args: seed n m mode. Prints one test: "n m", then the n ids of A, then the m ids of B.
# Modes:
#   small    - ids from 1..10, many repeats (the brute checks these)
#   random   - ids up to 10^9; about a third of the different ids are shared
#   repeats  - few different ids, each repeated many times on both sides
#   disjoint - no id is shared
#   same     - B has the same ids as A, in another order and with other repeats
#   subset   - every id of B is also in A
#   big      - all ids different within a list, half of them shared (the most work)
#   digits   - ids of 1 to 10 digits, so text order and number order differ
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
TOP = 10**9


def distinct(k, lo=1, hi=TOP):
    s = set()
    while len(s) < k:
        s.add(rng.randint(lo, hi))
    return list(s)


if mode == "small":
    a = [rng.randint(1, 10) for _ in range(n)]
    b = [rng.randint(1, 10) for _ in range(m)]
elif mode == "repeats":
    pool = distinct(rng.randint(3, 30))
    a = [rng.choice(pool[: len(pool) * 2 // 3 + 1]) for _ in range(n)]
    b = [rng.choice(pool[len(pool) // 3:]) for _ in range(m)]
elif mode == "disjoint":
    pool = distinct(n + m)
    a, b = pool[:n], pool[n:]
elif mode == "same":
    pool = distinct(max(1, min(n, m) // 2))
    a = pool + [rng.choice(pool) for _ in range(n - len(pool))]
    b = pool + [rng.choice(pool) for _ in range(m - len(pool))]
elif mode == "subset":
    pool = distinct(max(1, n // 2))
    a = pool + [rng.choice(pool) for _ in range(n - len(pool))]
    b = [rng.choice(pool) for _ in range(m)]
elif mode == "big":
    shared = min(n, m) // 2
    pool = distinct(n + m - shared)
    a = pool[:n]
    b = pool[:shared] + pool[n:]
elif mode == "digits":
    def one():
        d = rng.randint(1, 10)
        return rng.randint(10 ** (d - 1), min(TOP, 10**d - 1))
    pool = list({one() for _ in range(n + m)})
    a = [rng.choice(pool) for _ in range(n)]
    b = [rng.choice(pool) for _ in range(m)]
else:
    pool = distinct(max(2, (n + m) // 2))
    k = len(pool) // 3
    a_pool, b_pool = pool[: 2 * k + 1], pool[k:]
    a = [rng.choice(a_pool) for _ in range(n)]
    b = [rng.choice(b_pool) for _ in range(m)]
rng.shuffle(a)
rng.shuffle(b)
print(f"{n} {m}\n{' '.join(map(str, a))}\n{' '.join(map(str, b))}")
