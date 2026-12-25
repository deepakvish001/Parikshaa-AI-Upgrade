# Args: seed n k mode d. Prints one test: "n k", then the n pass ids.
# Size note: the stated limits are n <= 2 * 10^5 and ids up to 10^9, but 2 * 10^5 ids of 10 digits
# would be about 2.2 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 use ids of
# at most 3 digits (modes pool/runs/cycle/same/two), and the tests with 10-digit ids (bigpool,
# distinct) stop at 7 * 10^4 entries.
# mode (the ids):
#   pool     - each id uniform from d ids picked in 1..999 (d <= 999)
#   bigpool  - each id uniform from d ids picked in 1..10^9
#   distinct - n different ids in 1..10^9
#   runs     - runs of 1..12 equal ids, each run's id from d ids in 1..999
#   cycle    - the d ids 1..d in a shuffled order, repeated: every long block holds all d
#   same     - one id for the whole log
#   two      - 2 ids in random order
#   lastnew  - one id everywhere except the last d entries, which are d other different ids
# k: a number, or "all" (the number of different ids in the log), "over" (one more than that,
# capped at n), "half" (about half of it), "rand" (uniform in 1..that number)
import random
import sys

args = sys.stdin.readline().split()
seed, n, karg, mode = int(args[0]), int(args[1]), args[2], args[3]
d = int(args[4]) if len(args) > 4 else 10
rng = random.Random(seed)

if mode == "pool":
    ids = rng.sample(range(1, 1000), d)
    a = [rng.choice(ids) for _ in range(n)]
elif mode == "bigpool":
    ids = rng.sample(range(1, 10**9 + 1), d)
    a = [rng.choice(ids) for _ in range(n)]
elif mode == "distinct":
    a = rng.sample(range(1, 10**9 + 1), n)
elif mode == "runs":
    ids = rng.sample(range(1, 1000), d)
    a = []
    while len(a) < n:
        a += [rng.choice(ids)] * rng.randint(1, 12)
    a = a[:n]
elif mode == "cycle":
    order = list(range(1, d + 1))
    rng.shuffle(order)
    a = [order[i % d] for i in range(n)]
elif mode == "same":
    v = rng.randint(1, 999)
    a = [v] * n
elif mode == "two":
    x, y = rng.sample(range(1, 1000), 2)
    a = [rng.choice((x, y)) for _ in range(n)]
elif mode == "lastnew":
    ids = rng.sample(range(1, 1000), d + 1)
    a = [ids[0]] * (n - d) + ids[1:]
else:
    raise SystemExit("unknown mode " + mode)

m = len(set(a))
if karg == "all":
    k = m
elif karg == "over":
    k = min(n, m + 1)
elif karg == "half":
    k = max(1, m // 2)
elif karg == "rand":
    k = rng.randint(1, m)
else:
    k = int(karg)
sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, a)) + "\n")
