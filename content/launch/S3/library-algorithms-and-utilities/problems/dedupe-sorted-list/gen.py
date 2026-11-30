# Args: seed n q mode. Prints one test: n token numbers, then q queries.
# Modes:
#   random   - tokens from a pool of about n/2 values in 1..10^6, so many repeat
#   small    - tokens 1..20, queries 1..22 (the brute checks these)
#   few      - only 1 to 5 different tokens, each repeated many times
#   distinct - every token different
#   sorted   - like random, but the tokens already come in increasing order
#   spread   - repeats of a value are far apart in the input (unique without sort keeps them)
#   anti     - n different tokens in 1..10^5 and every query is a missing token
#              (a linear search walks the whole list for every query)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
M = 10**6
if mode == "small":
    a = [rng.randint(1, 20) for _ in range(n)]
elif mode == "few":
    pool = rng.sample(range(1, M + 1), rng.randint(1, 5))
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "distinct":
    a = rng.sample(range(1, M + 1), n)
elif mode == "anti":
    a = rng.sample(range(1, 10**5 + 1), n)
elif mode == "spread":
    pool = rng.sample(range(1, M + 1), max(1, n // 4))
    a = [pool[i % len(pool)] for i in range(n)]
    rng.shuffle(pool)
else:
    pool = rng.sample(range(1, M + 1), max(1, n // 2))
    a = [rng.choice(pool) for _ in range(n)]
if mode == "sorted":
    a.sort()
have = sorted(set(a))
qs = []
if mode == "anti":
    seen = set(a)
    missing = [v for v in range(1, 10**5 + 1) if v not in seen] or [10**5 + 1]
    qs = [rng.choice(missing) for _ in range(q)]
else:
    for _ in range(q):
        r = rng.random()
        if mode == "small":
            qs.append(rng.randint(1, 22))
        elif r < 0.5:
            qs.append(rng.choice(have))
        elif r < 0.6:
            qs.append(rng.choice((1, M, have[0], have[-1])))
        else:
            v = rng.choice(have) + rng.choice((-1, 1))
            qs.append(min(M, max(1, v)))
lines = [f"{n} {q}", " ".join(map(str, a))]
lines += [str(x) for x in qs]
print("\n".join(lines))
