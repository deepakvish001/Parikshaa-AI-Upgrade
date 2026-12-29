import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
HIDE = ["name", "dob", "email", "address", "remarks"]
TAIL = ["phone", "card", "whatsapp"]
OPEN = ["test", "centre", "status", "items", "family", "data", "home", "work", "ms", "fasting", "phones", "filename"]
NAMES = ["Kavita Rao", "Zoë D'Mello", "श्री नाथ", "Imran", "Li"]

def cased(k):
    r = rng.random()
    p = 0.6 if kind == "caps" else 0.2
    return k.upper() if r < p / 2 else k.capitalize() if r < p else k

def leaf():
    r = rng.random()
    if r < 0.12:
        return None
    if r < 0.22:
        return rng.random() < 0.5
    if r < 0.4:
        return rng.choice([0, 7, 42, 417, 5120, 50417, 5550000000 + rng.randint(0, 99999), -3, -5120])
    if r < 0.6:
        return "555%07d" % rng.randint(0, 99999)
    return rng.choice(NAMES + ["", "ab", "abcd", "abcde", "HbA1c", "ready"])

def value(depth, left):
    r = rng.random()
    deep = 0.75 if kind in ("deep", "below") else 0.45
    if depth <= 0 or left[0] <= 0 or r > deep:
        return leaf()
    if r < deep / 3:
        out = []
        for _ in range(rng.randint(0, 3)):
            left[0] -= 1
            out.append(value(depth - 1, left))
        return out
    return obj(depth - 1, left)

def obj(depth, left):
    out = {}
    for _ in range(rng.randint(0, 5)):
        if left[0] <= 0:
            break
        left[0] -= 1
        pool = TAIL if kind == "below" and rng.random() < 0.6 else rng.choice([HIDE, TAIL, OPEN, OPEN])
        k = cased(rng.choice(pool))
        out[k] = value(depth, left)
    return out

print(t)
for _ in range(t):
    hide = rng.sample(HIDE, rng.randint(1, 5))
    tail = rng.sample(TAIL, rng.randint(1, 3))
    left = [n]
    rec = obj(rng.randint(2, 9), left)
    for _ in range(3):
        if len(rec) < 3 and left[0] > 0:
            left[0] -= 1
            rec[cased(rng.choice(TAIL + HIDE + OPEN))] = value(5, left)
    print(json.dumps({"hide": hide, "tail": tail, "record": rec}, ensure_ascii=False))
