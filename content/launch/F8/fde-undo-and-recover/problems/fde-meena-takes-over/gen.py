import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
TOOLS = ["book_van", "hold_item", "book_lift", "send_text"]
WHY = ["no van before 18:00", "office closed", "not in stock"]
CLOCKS = ["09:05", "16:30", "16:40", "16:41", "17:00", "18:15"]
print(t)
for _ in range(t):
    trace = []
    for i in range(rng.randint(0, n)):
        tool = rng.choice(TOOLS if kind != "refused" else TOOLS[:2])
        if rng.random() < (0.75 if kind == "refused" else 0.35):
            trace.append({"tool": tool, "ok": False, "why": rng.choice(WHY)})
        else:
            say = rng.choice(["Bed B-12 held", "Van booked", "Lift booked at gate 2", "Zoë told the new time", "Desk held for the student until the office calls"])
            until = rng.choice(CLOCKS) if rng.random() < (0.8 if kind == "clock" else 0.4) else None
            trace.append({"tool": tool, "ok": True, "say": say, "until": until})
    room = rng.randint(0, 2000) if kind == "wide" else rng.randint(40, 90 + 22 * min(len(trace), 40))
    print(json.dumps({"goal": rng.choice(["Bed and desk by Friday", "Give back 2 chairs"]), "question": rng.choice(["Is 18:30 fine?", "Who pays the second van?"]), "trace": trace, "now": rng.choice(["16:40", "16:40", "17:00", "08:00"]), "room": room}))
