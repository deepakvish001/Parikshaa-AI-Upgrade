# Args: seed n q mode. Prints one test.
# Modes: random (values 1..10^9, repeats possible, half the queries are values), distinct (no repeats), ties
# (values 1..5, many repeats), present (every query is a value), absent (no query is a value), all (the queries walk
# every position, then repeat), outside (queries below the smallest or above the largest value), gaps (values with
# gaps of 2, queries are values and their neighbours), mid (every query is the first middle, so every answer is 1).
# The largest tests (n = q = 30000, values up to 10^9) are about 600 KB.
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
M = 10**9

if mode == "ties":
    a = sorted(rng.randint(1, 5) for _ in range(n))
elif mode == "gaps":
    start = rng.randint(2, M - 2 * n)
    a = [start + 2 * i for i in range(n)]
elif mode in ("distinct", "absent", "all"):
    a = sorted(rng.sample(range(2, M), n))
elif mode == "outside":
    a = sorted(rng.randint(2, M - 1) for _ in range(n))
else:
    a = sorted(rng.randint(1, M) for _ in range(n))
vals = set(a)


def missing():
    while True:
        x = rng.randint(1, M)
        if x not in vals:
            return x


xs = []
for k in range(q):
    if mode == "present":
        xs.append(rng.choice(a))
    elif mode == "absent":
        xs.append(missing())
    elif mode == "all":
        xs.append(a[k % n])
    elif mode == "mid":
        xs.append(a[(n - 1) // 2])
    elif mode == "outside":
        xs.append(rng.randint(1, a[0] - 1) if rng.random() < 0.5 else rng.randint(a[-1] + 1, M))
    elif mode == "gaps":
        xs.append(rng.choice(a) + rng.randint(-1, 1))
    elif mode == "ties":
        xs.append(rng.randint(0, 6) if rng.random() < 0.3 else rng.choice(a))
        xs[-1] = max(1, xs[-1])
    else:
        xs.append(rng.choice(a) if rng.random() < 0.5 else rng.randint(1, M))
if mode == "all":
    rng.shuffle(xs)
print(n, q)
print(" ".join(map(str, a)))
print(" ".join(map(str, xs)))
