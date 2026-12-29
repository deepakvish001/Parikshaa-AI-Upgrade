import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
pool = ["room_status", "book_taxi", "bill_due", "laundry_list", "wake_up_call", "room_service", "late_checkout", "spa_slots", "order_towels", "lost_items", "key_card", "parking_pass", "table_for_two", "airport_pickup", "invoice_copy"]
made_up = ["check_minibar", "refund_all", "room_state", "open_door", "", "book", "guest_phone"]
def twisted(x):
    k = rng.randint(0, 5)
    if k == 0: return x.replace("_", "-")
    if k == 1: return "".join(p.capitalize() for p in x.split("_"))
    if k == 2: return x.replace("_", " ").title()
    if k == 3: return x.replace("_", ".")
    if k == 4: return x.upper()
    return x.replace("_", "") + "_"
print_results = [None, 0, "done", ["204", "310"], {"ok": False}, "Taxi at 18:30", 45000, []]
for _ in range(t):
    tools = {x: rng.choice(print_results) for x in rng.sample(pool, rng.randint(0 if kind == "few" else 3, 4 if kind == "few" else 9))}
    calls = []
    for i in range(rng.randint(0, n)):
        p = rng.random()
        limit = 0.75 if kind == "alike" else 0.3
        if tools and p < limit:
            x = twisted(rng.choice(list(tools)))
        elif p < limit + 0.2 or not tools:
            x = rng.choice(made_up)
        else:
            x = rng.choice(list(tools))
        calls.append({"id": "c%d" % (i + 1), "tool": x, "args": rng.choice([{}, {"room": "204"}])})
    print(json.dumps({"tools": tools, "calls": calls}))
