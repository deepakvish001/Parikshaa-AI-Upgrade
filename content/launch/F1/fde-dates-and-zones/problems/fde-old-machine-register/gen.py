import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
import calendar
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)


def day(y):
    m = rng.randint(1, 12)
    d = rng.randint(1, calendar.monthrange(y, m)[1])
    if rng.random() < 0.08 and calendar.isleap(y):
        m, d = 2, 29
    return (y, m, d)


def show(v, four):
    return "%02d/%02d/%s" % (v[2], v[1], "%04d" % v[0] if four else "%02d" % (v[0] % 100))


for _ in range(t):
    today = day(rng.randint(2015, 2035))
    ty = today[0]
    machines = []
    for i in range(rng.randint(0, n)):
        old = kind == "old" or rng.random() < 0.3
        b = day(rng.randint(ty - 98, ty - 45) if old else rng.randint(ty - 45, ty))
        if kind == "near" and rng.random() < 0.6:
            b = (ty, today[1], today[2]) if rng.random() < 0.3 or today[1:] == (2, 29) else day(ty)
            if b > today:
                b = (ty - 100, b[1], b[2] if b[1:] != (2, 29) else 28)
        if b > today:
            b = (ty - 1, b[1], min(b[2], 28))
        e = None
        if rng.random() > 0.12:
            e = day(b[0] + rng.choice([0, 1, 1, 5, 12, 30, 60, max(0, ty - b[0]), max(0, ty - b[0]) + 1]))
            if e < b:
                e = b
            if rng.random() < 0.1 and today >= b:
                e = today
            if (e[0] - b[0], e[1:]) >= (100, b[1:]):
                e = b
        machines.append({"id": "%s-%02d" % (rng.choice(["TC", "MC", "LD"]), i + 1), "bought": show(b, rng.random() < 0.15), "insured_until": e and show(e, rng.random() < 0.15)})
    print(json.dumps({"today": "%04d-%02d-%02d" % today, "machines": machines}))
