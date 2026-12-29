import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
OFFICES = ["PEN", "CYC", "PON", "RAT", "WCD", "PE", "RD", "TOIL"]
FILL = ["see", "as per", "the order", "of the block office,", "for widows", "with", "14 26", "page 2/26", "on 12.10.2026", "कार्यालय", "old", "form 16", "and", "open"]


def spell(o, s, y):
    if kind != "clean":
        o = rng.choice([o, o.lower(), o.capitalize()])
        s = rng.choice(["%d", "%d", "%03d", "%04d"]) % s
        y = rng.choice([y, y, "20" + y])
        a, b = rng.choice(["/", "-", " ", ".", " / ", "--", "/ "]), rng.choice(["/", "-", " ", ".", " - ", "/"])
    else:
        s, a, b = str(s), "/", "/"
    return o + a + s + b + y


def number():
    if kind == "near":
        return rng.choice(offices[:2]), rng.choice([1, 2, 6, 11, 12, 21, 26, 112, 126]), rng.choice(["12", "26", "61", "11", "20"])
    return rng.choice(offices), rng.randint(1, 9999 if kind == "large" else 6), rng.choice(["24", "25", "26"])


def broken(o, s, y):
    return rng.choice([o + str(s) + "/" + y, "x" + o + "/" + str(s) + "/" + y, o + "/" + str(s) + "/" + y + "5", o + "/" + str(s) + "/19" + y,
                       o + "/" + str(s) + "/" + y + "a", o + "/" + str(s) + ", " + y, o + "/" + str(s), "ZZZ/" + str(s) + "/" + y, o + "/" + str(s).zfill(5) + "/" + y])


def text(most, known):
    parts = []
    for _ in range(rng.randint(0, most)):
        roll = rng.random()
        if roll < 0.4:
            parts.append(rng.choice(FILL))
        elif roll < 0.85:
            parts.append(spell(*(rng.choice(known) if known and rng.random() < 0.6 else number())) + rng.choice(["", ",", "?", ")"]))
        else:
            parts.append(broken(*number()))
    return " ".join(parts)[:270].strip()


print(t)
for _ in range(t):
    offices = rng.sample(OFFICES, rng.randint(2, 6))
    have = sorted({number() for _ in range(rng.randint(0, n))})
    rng.shuffle(have)
    ask = text(5, have)
    if have and rng.random() < 0.7:
        ask = (ask + " ").lstrip() + spell(*rng.choice(have))
    cs = [{"number": "%s/%d/%s" % h, "text": text(12 if kind == "large" else 4, have)} for h in have]
    print(json.dumps({"question": ask, "circulars": cs, "offices": offices}, ensure_ascii=False))
