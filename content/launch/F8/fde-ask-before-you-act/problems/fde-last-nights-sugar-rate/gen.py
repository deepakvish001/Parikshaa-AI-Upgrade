import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    tries = rng.randint(1, n)
    look = rng.choice([0, 1, 5, 20])
    rate = rng.choice([4180, 9650, 13200])
    rates, at = [[0, rate]], 0
    for _ in range(rng.randint(0, 19 if n > 6 else 6)):
        at += rng.randint(1, 400)
        rate = max(1, rate + rng.choice([-50, -10, 0, 10, 130]) * (0 if kind == "steady" else 1))
        rates.append([at, rate])
    answers = []
    for _ in range(tries):
        late = rng.choice([0, 1, 30, 600])
        good = rng.choice([60, 600, 3600])
        if kind == "edge" or rng.random() < 0.3:
            good = max(0, late + look + rng.choice([-1, 0, 0, 1, -look]))
        answers.append({"after": rng.choice([0, 10, 90, 300]), "late": late, "yes": rng.random() < 0.88, "good_for": good})
    print(json.dumps({"tries": tries, "look": look, "rates": rates, "answers": answers}))
