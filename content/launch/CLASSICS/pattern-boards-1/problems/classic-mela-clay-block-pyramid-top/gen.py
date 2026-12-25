import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
free = "ABCD"
every = [x + y + z for x in free for y in free for z in free]
if kind == "guard":
    n = A[2]
    bottom = "E" + "".join(rng.choice(free) for _ in range(n - 2)) + "E"
    rules = every + [x + "E" + "E" for x in free] + ["E" + x + "E" for x in free]
    if A[3] == 1:
        rules.append("EE" + rng.choice(free))
else:
    colours = "ABCDE"[: rng.randint(2, A[3])]
    n = rng.randint(2, A[2])
    bottom = "".join(rng.choice(colours) for _ in range(n))
    every = [x + y + z for x in colours for y in colours for z in colours]
    pairs = [x + y for x in colours for y in colours]
    if kind == "single":
        rules = [p + rng.choice(colours) for p in pairs if rng.random() < 0.9]
    elif kind == "sparse":
        rules = rng.sample(every, min(len(every), rng.randint(1, len(pairs) + 2)))
    elif kind == "choice":
        rules = []
        for p in pairs:
            for z in rng.sample(colours, rng.choice([0, 1, 1, 2, 2])):
                rules.append(p + z)
    else:
        rules = rng.sample(every, rng.randint(len(every) // 3, len(every) // 2))
rng.shuffle(rules)
print(bottom)
print(len(rules))
for r in rules:
    print(r)
