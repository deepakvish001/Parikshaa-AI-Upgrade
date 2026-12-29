import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
SAY = ["Van booked for Ravi", "Sofa S-4 held", "Lift booked for 5 pm", "Time sent to Zoë", "Helper added for R-310", "Bed B-2 held", "Pickup moved to Friday"]
WHY = ["office closed", "no van free", "not in stock"]
print(t)
for _ in range(t):
    log, live, no = [], [], 0
    for _ in range(rng.randint(0, n)):
        x = rng.random()
        if live and x < (0.65 if kind in ("undo", "open") else 0.35):
            of = rng.choice(live)
            r = rng.choice(["refused", "no answer", "refused", "no answer", "ok"] if kind == "open" else ["ok", "refused", "no answer"])
            if r == "ok":
                live.remove(of)
            log.append({"kind": "undo", "of": of, "result": r})
        elif x > 0.85 and kind != "undo":
            log.append({"kind": "look", "say": "Order R-310 read", "result": rng.choice(["ok", "no answer"])})
        else:
            no += rng.randint(1, 3)
            r = rng.choice(["ok", "ok", "ok", "refused", "no answer"])
            e = {"kind": "do", "no": no, "say": rng.choice(SAY), "result": r}
            if r == "refused":
                e["why"] = rng.choice(WHY)
            else:
                live.append(no)
            log.append(e)
    print(json.dumps(log))
