import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
CARDS = {"book_van": {"same": ["order", "leg"], "free": ["note"]}, "hold_item": {"same": ["item"], "free": []}, "send_text": {"same": ["order", "about", "to"], "free": ["words", "note"]}}
ORDERS = ["R-1", "R-1-2", "R-2"] if kind == "glue" else ["R-310", "R-311"]
LEGS = ["2-3", "3", "2", None] if kind == "glue" else ["delivery", "pickup", None]
NOTES = ["call first", "gate 2", "Zoë waits", "please"]
print(t)
for _ in range(t):
    calls = []
    for i in range(rng.randint(0, n)):
        tool = rng.choice(["book_van"] * 3 + ["hold_item", "send_text", "read_order"])
        if tool == "book_van":
            args = {"order": rng.choice(ORDERS), "leg": rng.choice(LEGS), "slot": rng.choice(["Tue 10-12", "Wed 16-18"] if kind != "words" else ["Tue 10-12"]), "note": rng.choice(NOTES)}
            if rng.random() < 0.3:
                args["helpers"] = rng.choice([1, 2, None])
        elif tool == "hold_item":
            args = {"item": rng.choice(["bed B-2", "sofa S-4"]), "days": rng.choice([2, 2, 3])}
        elif tool == "send_text":
            args = {"order": rng.choice(ORDERS), "about": rng.choice(["time", "bill"]), "to": rng.choice(["Ravi", "Zoë"]), "words": rng.choice(["Your bed comes.", "The bed is coming."])}
        else:
            args = {"order": rng.choice(ORDERS)}
        args = {k: v for k, v in args.items() if v is not None or rng.random() < 0.5}
        if rng.random() < 0.5:
            args = dict(reversed(list(args.items())))
        calls.append({"request": rng.choice(["Q-1", "Q-1", "Q-2"]), "id": "c-" + str(i + 1), "tool": tool, "args": args})
    share = 0.5 if kind == "refused" else 0.1
    print(json.dumps({"cards": CARDS, "calls": calls, "refuse": [k for k in range(1, len(calls) + 1) if rng.random() < share]}))
