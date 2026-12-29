import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
names = ["room_status", "rooms_to_clean", "bill_due", "room_line", "suite_status", "laundry_due"]
natural = {"room_status": "status", "rooms_to_clean": "to_clean", "bill_due": "due", "room_line": "sentence", "suite_status": "status", "laundry_due": "due"}
for _ in range(t):
    rooms = {str(rng.randint(1, 4) * 100 + rng.randint(1, 9)): rng.choice(["clean", "dirty", "in use"] if kind != "empty" else ["clean", "in use"]) for _ in range(rng.randint(0, 9))}
    bills = {"B%d" % rng.randint(1, 40): rng.choice([0, 0, 45000, 129950, 5]) for _ in range(rng.randint(0, 7))}
    common = rng.sample(names, rng.randint(1, len(names)))
    tools = [{"name": x, "does": natural[x]} for x in common]
    for _ in range(rng.randint(1, 5) if kind == "own" else rng.randint(0, 2)):
        x = rng.choice(common)
        tools.append({"name": x, "does": rng.choice(["status", "sentence", "to_clean", "due"])})
    calls = []
    for i in range(rng.randint(0, n)):
        x = rng.choice(tools)["name"]
        call = {"id": "c%d" % (i + 1), "tool": x}
        kinds = {y["does"] for y in tools if y["name"] == x}
        if kinds == {"to_clean"} or rng.random() < (0.4 if kind == "noargs" else 0.05):
            how = rng.randint(0, 2)
            if how:
                call["args"] = None if how == 1 else {}
        else:
            call["args"] = {"room": rng.choice(list(rooms) + ["999"])} if rng.random() < 0.6 else {"bill": rng.choice(list(bills) + ["B99"])}
        calls.append(call)
    print(json.dumps({"rooms": rooms, "bills": bills, "tools": tools, "calls": calls}))
