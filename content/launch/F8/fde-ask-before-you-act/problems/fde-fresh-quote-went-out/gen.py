import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
TOOLS = {"get_stock": "read", "get_fresh_quote": "write", "list_orders": "read", "list_on_portal": "write", "find_mill": "read",
         "place_order": "write", "order_history": "read", "cancel_order": "write", "pay_advance": "write", "find_and_hold_truck": "write"}
print(t)
for _ in range(t):
    kinds = {k: v for k, v in TOOLS.items() if rng.random() < (0.6 if kind == "gaps" else 0.93)}
    calls, owner = [], {}
    for i in range(rng.randint(0, n)):
        tool = rng.choice(list(TOOLS))
        if kind == "writes" and rng.random() < 0.7:
            tool = rng.choice(["place_order", "cancel_order", "pay_advance", "get_fresh_quote"])
        cid = "c%d" % (i + 1)
        args = {"item": rng.choice(["sugar", "toor dal", "rice", "mustard oil"]), "bags": rng.choice([5, 20, 80])}
        calls.append({"id": cid, "tool": tool, "args": args, "gives": tool + " ok " + str(rng.randint(1, 99))})
        r = rng.random()
        if r < (0.93 if kind in ("writes", "gaps") else 0.75):
            owner[cid] = "yes" if rng.random() < 0.7 else "no"
    print(json.dumps({"kinds": kinds, "calls": calls, "owner": owner}))
