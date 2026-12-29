import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    unit = rng.choice([1, 10, 100])
    head = rng.choice([0, 3, 9]) * unit
    top = head + rng.choice([4, 6, 10, 20]) * unit
    each = rng.choice([1, 40, 60])
    most = each * rng.randint(1, 3 if kind == "reply" else 9) + rng.randint(0, each - 1)
    answers = []
    for i in range(rng.randint(0 if n < 50 else n // 2, n)):
        r = rng.random()
        if r < (0.25 if kind == "odd" else 0.08):
            k = 0
        elif r < (0.45 if kind == "odd" else 0.15):
            k = top - head + rng.choice([1, 1, 5 * unit])
        elif r < 0.25:
            k = top - head
        else:
            k = rng.randint(1, 4) * unit if kind != "reply" else rng.randint(1, 2)
        answers.append(["A%d" % (i + 1), k])
    print(json.dumps({"answers": answers, "head": head, "max_input": top, "each_out": each, "max_output": most}))
