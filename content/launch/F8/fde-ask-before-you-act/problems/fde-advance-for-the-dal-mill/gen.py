import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Suresh", "Meena", "Imran", "Lata", "Gopal", "Zoya", "Prakash", "राधा", "Dev", "Nisha"]
print(t)
for _ in range(t):
    amount = rng.choice([40000, 100000, 600000])
    two = rng.choice([100000, 100000, amount, amount + 1])
    names = NAMES[: rng.randint(0 if rng.random() < 0.05 else 2, 10 if n > 30 else 5)]
    people = {}
    for name in names:
        people[name] = {"logins": [name.lower() + "-" + d for d in rng.sample(["phone", "office", "tab"], rng.randint(1, 3))], "up_to": rng.choice([0, 50000, amount - 1, amount, amount, 1000000])}
    logins = [x for p in people.values() for x in p["logins"]] + ["old-clerk"]
    events = []
    for _ in range(rng.randint(0, n)):
        r = rng.random()
        if r < (0.2 if kind == "edits" else 0.05):
            events.append({"edit": True})
            continue
        r = rng.random()
        no = 0.03 if kind == "yes" else 0.12
        say = "no" if r < no else "back" if r < no + 0.15 else "yes"
        events.append({"login": rng.choice(logins), "say": say})
    asked = rng.choice(names + ["Ravi"]) if names else "Ravi"
    print(json.dumps({"step": {"amount": amount, "asked_by": asked, "two_from": two}, "people": people, "events": events}))
