import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
keys = ["Sample", "Time", "Fat", "SNF", "Member", "Remark", "Can", "Water added"]


def value(key):
    if key == "Time":
        return "%02d:%02d" % (rng.randint(5, 20), rng.randint(0, 59))
    if key == "Remark":
        return rng.choice(["", "ok", "can no: 7", "test again: low fat", "Ren\u00e9e's can", "::", "smell ok"])
    if key == "Member":
        return rng.choice(["Asha", "Bhola Yadav", "Jos\u00e9", "M: 104"])
    return "%d.%d" % (rng.randint(0, 9), rng.randint(0, 9))


print(t)
for _ in range(t):
    out = []
    if rng.random() < 0.3:
        out += [rng.choice(["", "  "])] * rng.randint(1, 2)
    count = rng.randint(0 if kind == "mix" else 1, n)
    for i in range(count):
        if rng.random() < 0.7:
            out.append(rng.choice(["MILK TEST", "Village centre 4", "  * * *"]))
        for _ in range(rng.randint(0 if rng.random() < 0.3 else 1, 5)):
            k = rng.choice(["Time", "Remark"] if kind == "colons" and rng.random() < 0.7 else keys)
            pad = rng.choice(["", "", " ", "   "])
            out.append(pad + k + rng.choice(["", "", " "]) + ":" + rng.choice([" ", " ", "", "  "]) + value(k) + rng.choice(["", "", " "]))
        if i < count - 1:
            out += [rng.choice(["", " ", "   "] if kind == "blanks" else ["", "", "", " "]) for _ in range(rng.randint(1, 3))]
    if kind != "open" and rng.random() < 0.5:
        out += [""] * rng.randint(1, 2)
    print(json.dumps({"text": "\n".join(out)}))
