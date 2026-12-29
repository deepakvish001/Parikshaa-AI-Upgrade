import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]


def commas(d):
    r = rng.random()
    if len(d) <= 3 or r < 0.25:
        return d
    head, tail = d[:-3], d[-3:]
    size = 2 if r < 0.8 else 3
    parts = []
    while head:
        parts.append(head[-size:])
        head = head[:-size]
    return ",".join(parts[::-1] + [tail])


def write(v):
    if v == 0 and rng.random() < 0.6:
        return rng.choice(["-", " - "])
    rupees, p = divmod(abs(v), 100)
    text = commas(str(rupees))
    if p % 10 == 0 and p and rng.random() < 0.6:
        text += "." + str(p // 10)
    elif p or rng.random() < 0.3:
        text += ".%02d" % p
    elif rng.random() < (0.7 if kind == "slash" else 0.25):
        text += rng.choice(["/-", " /-"])
    front = rng.choice(["", "", "₹", "₹ ", "Rs ", "Rs.", "RS. ", "rs"])
    if v >= 0:
        return front + text + rng.choice(["", "", " Dr", "DR", " dr"])
    r = rng.random()
    if r < 0.25:
        return rng.choice(["-" + front + text, front + "-" + text, "- " + front + text])
    if r < 0.5:
        return rng.choice([front + "(" + text + ")", "(" + front + text + ")", "( " + text + " )"])
    if r < 0.75 and kind != "marks":
        return front + text + rng.choice([" Cr", "Cr", " CR", " cr"])
    return rng.choice([front + "(" + text + ") Cr", "-" + front + text + " Cr", "(" + front + "-" + text + ")"])


print(t)
for _ in range(t):
    top = rng.choice([500, 100000, 10 ** 7, 10 ** 9])
    bal = rng.choice([0, 1, -1]) * rng.randint(0, top)
    opening = write(bal)
    rows = []
    for _ in range(rng.randint(0, n)):
        a = rng.choice([0, 1, 1, -1, -1]) * rng.randint(1, top)
        if rng.random() < 0.6:
            a = a // 100 * 100
        elif rng.random() < 0.5:
            a = a // 10 * 10
        text = write(a)
        bal += a
        if rng.random() < (0.4 if kind == "slips" else 0.12):
            slip = rng.choice([100, -100, 9 * rng.randint(1, 50) * 100, -2 * a, 45, -bal * 2])
            bal += slip
        rows.append({"amount": text, "balance": write(bal)})
    print(json.dumps({"opening": opening, "rows": rows}, ensure_ascii=False))
