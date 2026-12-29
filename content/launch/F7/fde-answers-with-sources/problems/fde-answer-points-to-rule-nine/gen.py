import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
BITS = ["The gates close at 9 pm", "Late entry needs a note", "The fee is Rs 750", "Bring the hall ticket", "Attendance must be 75%", "फॉर्म वार्डन देंगे",
        "See the notice [see rule 4]", "This holds for Paper [II]", "Ask the warden []", "The year is 2026", "Rooms [A, 2] are closed"]
print(t)
for _ in range(t):
    count = 0 if rng.random() < 0.05 else rng.randint(1, 30 if kind == "big" else 5)
    out = ""
    for i in range(rng.randint(0 if kind != "big" else n, n)):
        out += rng.choice(BITS)
        for _ in range(rng.choice([0, 1, 1, 1, 2])):
            k = rng.choice([1, 1, 1, 2, 3])
            top = count + (4 if kind == "unreal" else 1)
            low = 0 if kind in ("unreal", "mix") else 1
            nums = [rng.randint(low, max(low, top if kind != "swap" else count)) for _ in range(k)]
            if kind == "unreal" and rng.random() < 0.3:
                nums = [rng.choice([0, count + 1, count + 9, 9999]) for _ in range(k)]
            sep = rng.choice([",", ", ", " , "])
            pad = rng.choice(["", "", " "])
            out += rng.choice([" ", " ", "", "  "]) + "[" + pad + sep.join(map(str, nums)) + pad + "]"
        out += rng.choice([". ", ".\n", "? "])
    print(json.dumps({"answer": out[:2000], "count": count}).replace("  ", " \\u0020"))
