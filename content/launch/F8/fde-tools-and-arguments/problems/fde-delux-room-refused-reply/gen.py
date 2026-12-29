import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
fields = {"room_type": ["single", "twin", "deluxe", "family", "suite", "studio", "attic", "garden", "corner"], "meal": ["none", "breakfast", "half board", "all"], "slot": ["%02d:00" % h for h in range(7, 22)], "city": ["Pune", "Kochi", "Goa", "Jaipur", "Zürich", "Leh"]}
wrong_values = ["delux", "Twin", "", None, True, False, 0, 3, 2.5, ["twin"], {"a": 1}, "कमरा", 'king "size"', "a\\b", "जुड़वाँ"]
texts = ["cannot reach pms-db-2 on port 5432", "rate", "user desk_bot has no right on table guests", "", "row 17: folio is null", "timed out after 30 s", "it's closed"]
for _ in range(t):
    f = rng.choice(list(fields))
    args = {x: rng.choice(["204", 2, True, "Asha"]) for x in rng.sample(["guest", "nights", "room", "late"], rng.randint(0, min(n, 4)))}
    p = rng.random()
    if kind == "bad" or (kind == "mix" and p < 0.5) or (kind == "breaks" and p < 0.15):
        allowed = fields[f][:]
        rng.shuffle(allowed)
        size = rng.choice([1, 4, 5, 6, 7, len(allowed)]) if kind == "bad" else rng.randint(1, len(allowed))
        tool = {"bad": [f, allowed[:size]]}
        if rng.random() < 0.75:
            args[f] = rng.choice(wrong_values)
    elif kind == "breaks" or p < 0.75:
        tool = {"breaks": [rng.choice(["KeyError", "ValueError", "RuntimeError", "TimeoutError"]), rng.choice(texts)]}
    elif p < 0.85:
        tool = {"busy": True}
    else:
        tool = {"gives": rng.choice([None, 0, [], "booked", {"booking": "BK-3", "ok": False}, ["204"]])}
    print(json.dumps({"args": args, "tool": tool}))
