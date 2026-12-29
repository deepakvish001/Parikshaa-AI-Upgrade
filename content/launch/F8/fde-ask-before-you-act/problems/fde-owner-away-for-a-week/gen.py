import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
PEOPLE = ["Devika", "Arjun", "Sonu", "Farhan", "Leela"]
STEPS = [1000, 20000, 50000, 200000]
print(t)
for _ in range(t):
    agent = {r: rng.choice([50000, 200000, 500000]) for r in ("order", "pay") if rng.random() < 0.9}
    day, events, jobs = 0, [], []
    size = rng.randint(1, n)
    people = PEOPLE[: rng.randint(3, 5)]
    # the first lines: somebody has rights, and there is a job
    first = [{"do": "give", "who": p, "right": rng.choice(["order", "pay"]), "up_to": rng.choice(STEPS)} for p in people if rng.random() < 0.7]
    for i in range(size):
        day += rng.choice([0, 0, 1, 2])
        if i < len(first):
            events.append({"day": day, **first[i]})
            continue
        r = rng.random()
        right = rng.choice(["order", "pay"])
        who = rng.choice(people)
        if not jobs or r < 0.1:
            jobs.append("J%d" % (len(jobs) + 1))
            events.append({"day": day, "do": "ask", "job": jobs[-1], "who": who})
        elif r < 0.2:
            events.append({"day": day, "do": "say", "job": rng.choice(jobs), "who": who, "text": rng.choice(["go ahead", "Devika here, it is fine", "जल्दी करो"])})
        elif r < 0.3:
            events.append({"day": day, "do": "give", "who": who, "right": right, "up_to": rng.choice([0] + STEPS)})
        elif r < 0.36:
            events.append({"day": day, "do": "leave", "who": who})
        elif r < (0.7 if kind == "covers" else 0.5):
            of = rng.choice([p for p in people if p != who])
            events.append({"day": day, "do": "cover", "of": of, "by": who, "right": right, "up_to": rng.choice(STEPS), "until": day + rng.choice([0, 1, 3, 10])})
        else:
            events.append({"day": day, "do": "step", "job": rng.choice(jobs), "right": right, "amount": rng.choice(STEPS + [1001, 50001])})
    print(json.dumps({"agent": agent, "events": events}))
