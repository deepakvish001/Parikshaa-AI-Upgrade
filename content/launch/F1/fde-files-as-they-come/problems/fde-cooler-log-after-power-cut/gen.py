import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]


def record(k):
    out = {"id": k}
    if rng.random() < 0.8:
        out["litres"] = rng.choice([0, 640, 655, -1])
    if rng.random() < 0.6:
        out["temp"] = rng.choice([{"top": 5}, {"top": 4, "low": 3}, {}, {"top": {"now": 4}}, None])
    if rng.random() < 0.4:
        out["note"] = rng.choice(["", "door {open}", "said \"ok\"", "a}b", "Jos\u00e9", "{\"id\": 9}", "\\", "{}"])
    if rng.random() < 0.2:
        out["cans"] = rng.choice([[], [4, 5], [{"no": 1}, {"no": 2}]])
    keys = list(out)
    if rng.random() < 0.35:
        rng.shuffle(keys)
    return json.dumps({key: out[key] for key in keys}, ensure_ascii=rng.random() < 0.5, separators=rng.choice([(", ", ": "), (",", ":")]))


def cut(s):
    return s[: rng.randint(1, len(s) - 1)]


print(t)
for _ in range(t):
    lines, k = [], 70
    for _ in range(rng.randint(0, n)):
        k += 1
        one, two, three = record(k), record(k + 1), record(k + 2)
        r = rng.random()
        broken = {"mix": 0.5, "clean": 0.1, "cut": 0.95, "glued": 0.9}[kind]
        if r > broken:
            line = one
        elif kind == "glued" and rng.random() < 0.6:
            line = rng.choice([one + two, one + " " + two, one + two + three, one + cut(two) + three])
        else:
            line = rng.choice([cut(one), cut(one) + two, cut(one) + two, cut(one) + cut(two) + three, one + cut(two), one[rng.randint(1, len(one) - 1):], "null", "72", "[" + one + "]", "{}", "power back", one + ","])
        lines.append(rng.choice(["", "", "", " "]) + line + rng.choice(["", "", " "]))
        if rng.random() < 0.12:
            lines.append(rng.choice(["", "  "]))
    print(json.dumps({"text": "\n".join(lines) + rng.choice(["", "\n"])}))
