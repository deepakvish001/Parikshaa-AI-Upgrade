import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, size, q, kind = A
words = ["bat", "bowl", "catch", "nets", "gym", "run"]
made = [0]
paths = []


def build(path, depth):
    made[0] += 1
    res = {}
    keys = rng.sample(words, rng.randint(1, 4 if size < 30 else 6))
    for n, key in enumerate(keys):
        p = path + [key]
        paths.append(p)
        if made[0] < size and depth < 5 and (kind == "deep" and n == 0 or rng.random() < 0.6):
            res[key] = build(p, depth + 1)
        else:
            res[key] = rng.randint(0, 3 if kind == "same" else 999)
    return res


plan = build([], 0)
grow = 0
while made[0] < size // 2 and grow < 300:
    name = "z" + "".join(chr(97 + int(c)) for c in str(grow))
    plan[name] = build([name], 1)
    paths.append([name])
    grow += 1
print(json.dumps(plan, separators=(",", ":")))
print(q)
count = 1
shows = 0
for i in range(q):
    v = rng.randrange(count)
    if kind == "chain":
        v = count - 1
    if kind == "branch":
        v = rng.randrange(min(count, 3))
    show_every = 3 if size < 30 else 25
    if i % show_every == show_every - 1:
        print("show", rng.choice([0, v]))
        continue
    p = list(rng.choice(paths))
    r = rng.random()
    if r < 0.2:
        p.append(rng.choice(words))
    elif r < 0.3:
        p = p[:1] + ["new", rng.choice(words)]
    p = ".".join(p[:8])
    if rng.random() < (0.5 if kind == "drop" else 0.2):
        print("drop", v, p)
    else:
        print("set", v, p, rng.randint(0, 3 if kind == "same" else 999))
    count += 1
