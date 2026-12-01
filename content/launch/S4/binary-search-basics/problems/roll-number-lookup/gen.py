# Args: seed n q mode. Prints one test.
# Modes: random (distinct rolls from 1..10^6, about half the queries are rolls), present (every query is a roll),
# absent (no query is a roll), consecutive (rolls are one block start..start+n-1), dense (rolls with gaps of 2,
# queries are rolls and their neighbours), all (the queries walk every seat, then repeat), last (every query is the
# last roll), edges (queries are the first and last rolls and the values just outside them).
# The largest tests (n = q = 50000, rolls up to 10^6) are about 750 KB.
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
M = 10**6

if mode == "consecutive":
    start = rng.randint(1, M - n + 1)
    r = list(range(start, start + n))
elif mode == "dense":
    start = rng.randint(1, M - 2 * n + 1)
    r = [start + 2 * i for i in range(n)]
else:
    r = sorted(rng.sample(range(1, M + 1), n))
rs = set(r)


def absent():
    while True:
        x = rng.randint(1, M)
        if x not in rs:
            return x


xs = []
for k in range(q):
    if mode == "present":
        xs.append(rng.choice(r))
    elif mode == "absent":
        xs.append(absent())
    elif mode == "dense":
        xs.append(max(1, min(M, rng.choice(r) + rng.randint(-1, 1))))
    elif mode == "all":
        xs.append(r[k % n])
    elif mode == "last":
        xs.append(r[-1])
    elif mode == "edges":
        xs.append(max(1, min(M, rng.choice([r[0], r[-1]]) + rng.randint(-1, 1))))
    else:
        xs.append(rng.choice(r) if rng.random() < 0.5 else rng.randint(1, M))
if mode == "all":
    rng.shuffle(xs)
print(n, q)
print(" ".join(map(str, r)))
print(" ".join(map(str, xs)))
