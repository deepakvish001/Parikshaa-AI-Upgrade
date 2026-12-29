import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
GROUPS = [["Lakshmi", "Laxmi", "Lakshmee"], ["Chaudhary", "Chowdhari", "Choudhry", "Chaudhuri", "Chaudahry"], ["Ramesh", "Rakesh", "Ramsh", "Ramehs"], ["Sunita", "Suneeta", "Sunit", "Sunitaa", "Sunila", "Snuita"], ["Kavita", "Savita", "Kavitha", "Kavit", "Kaveeta", "Kavtia"], ["Mira", "Meera", "Maira", "Mina"], ["Hari", "Ari", "Harri"], ["Pooja", "Puja", "Phuja"], ["Venkatesh", "Venktesh", "Wenkatesh", "Venkatseh", "Venkatest"], ["Fatima", "Phatima", "Fathima", "Fatma"], ["Gaurav", "Gourav", "Gorav"], ["Zo\u00eb", "Zoya", "Joya"], ["Bachchan", "Bachan"], ["Priya", "Pria", "Preeya"], ["Shah", "Sah", "Shaha"]]


def word():
    group = rng.choice(GROUPS)
    return group, rng.choice(group)


def slip(w):
    i = rng.randrange(len(w))
    way = rng.choice(["drop", "swap", "change", "double"])
    if way == "drop":
        return w[:i] + w[i + 1:]
    if way == "swap" and i + 1 < len(w):
        return w[:i] + w[i + 1] + w[i] + w[i + 2:]
    if way == "double":
        return w[:i] + w[i] + w[i:]
    return w[:i] + rng.choice("aeiknrst") + w[i + 1:]


def dress(ws):
    s = rng.choice([" ", " ", ". ", "-"]).join(ws)
    s = rng.choice(["", "", "", "Smt. ", "Shri ", "Dr ", "Km. "]) + s
    return rng.choice([s, s, s.upper(), s.lower()])


print(t)
for _ in range(t):
    parts = [word() for _ in range(rng.choice([1, 1, 2, 2, 3]))]
    if kind == "short":
        parts = [(g, rng.choice(g)) for g in rng.sample([x for x in GROUPS if len(x[0]) <= 5], len(parts))]
    shop = []
    for _ in range(rng.randint(0, n)):
        ws = [rng.choice(g) if rng.random() < 0.6 else w for g, w in parts]
        if kind == "slips" or rng.random() < 0.4:
            k = rng.randrange(len(ws))
            ws[k] = slip(ws[k])
        r = rng.random()
        if r < 0.12:
            ws = ws[:-1]
        elif r < 0.24:
            ws = ws + [word()[1]]
        elif r < 0.3:
            ws = ws[::-1]
        shop.append(dress(ws))
    print(json.dumps({"name": dress([w for _, w in parts]), "shop": shop}).replace("  ", " \\u0020"))
