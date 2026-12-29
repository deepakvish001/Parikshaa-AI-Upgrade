import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
tools = {
    "room_status": {"reads": [["room", "room"]], "writes": []},
    "set_status": {"reads": [], "writes": [["room", "room"]]},
    "list_rooms": {"reads": [["room", None]], "writes": []},
    "rooms_on_floor": {"reads": [["room", "room"], ["floor", "floor"]], "writes": []},
    "move_guest": {"reads": [["guest", "guest"]], "writes": [["room", "from_room"], ["room", "to_room"]]},
    "bill_total": {"reads": [["bill", "bill"]], "writes": []},
    "add_charge": {"reads": [["room", "room"]], "writes": [["bill", "bill"]]},
    "guest_name": {"reads": [["guest", "guest"]], "writes": []},
    "close_day": {"reads": [["room", None]], "writes": [["bill", None]]},
    "weather": {"reads": [], "writes": []},
}
values = {"room": ["204", "205", "310"], "from_room": ["204", "205"], "to_room": ["205", "310", "411"], "bill": ["B1", "B2", "204"], "guest": ["G1", "G2"], "floor": ["2", "3"]}
weights = {"mix": [3, 3, 1, 1, 2, 2, 2, 2, 1, 1], "reads": [6, 1, 2, 3, 0, 4, 1, 3, 0, 2], "writes": [1, 4, 1, 0, 5, 1, 5, 1, 1, 0], "all": [3, 3, 3, 3, 1, 2, 2, 0, 3, 0]}[kind]
for _ in range(t):
    calls = []
    for i in range(rng.randint(0, n)):
        x = rng.choices(list(tools), weights)[0]
        args = {}
        for _, name in tools[x]["reads"] + tools[x]["writes"]:
            if name is None:
                continue
            p = rng.random()
            if p < (0.7 if kind == "all" else 0.93):
                args[name] = rng.choice(values[name])
            elif p < (0.85 if kind == "all" else 0.96):
                args[name] = None
        calls.append({"id": "c%d" % (i + 1), "tool": x, "args": args})
    print(json.dumps({"tools": {x: tools[x] for x in tools}, "calls": calls, "limit": rng.choice([1, 2, 3, 4, 60, 60])}))
