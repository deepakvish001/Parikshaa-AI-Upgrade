import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, n, accounts, kind = A
month = 2592000
grace = rng.choice([0, 30, 100, 3600]) if kind != "months" else rng.choice([3600, 200000])
top = 4 if kind != "wide" else 40
plans = {name: {"fee": rng.choice([0, 9900, 49900]), "free": rng.choice([0, 10, 100, 1000]), "price": rng.choice([7, 333, 1000, 2500, 12345]), "rate": rng.randint(1, top)} for name in ("small", "shop", "big")}
names = [f"app{i}" for i in range(1, accounts + 1)]
out, keys, sent, ends, now, k = [], [], [], [], 0, 0
for a in names:
    out.append(f"open {a} {rng.choice(sorted(plans))}")
for a in names:
    for _ in range(rng.randint(1, 3)):
        out.append(f"make_key {now} {a}")
        keys.append(a)
if kind == "big":
    plans["big"] = {"fee": 10**9, "free": 1, "price": 10**9 - 1, "rate": 3}
while len(out) < n:
    r = rng.random()
    if r < 0.1 and now + 4 * month < 10**8:
        now = max(now, (now // month + 1) * month - rng.choice([0, 1, 30]))
        out += [f"bill {a} {now // month - rng.choice([0, 0, 1]) if now >= month else 0}" for a in names if rng.random() < 0.6]
    elif r < 0.16 and ends:
        now = max(now, rng.choice(ends[-3:]) - rng.choice([0, 0, 1]))
    elif r < 0.6:
        now += rng.choice([0, 1, 5, 20, 60])
    if now > 9 * 10**7:
        break
    r = rng.random()
    if r < 0.05:
        out.append(f"make_key {now} {rng.choice(names)}")
        keys.append(out[-1].split()[2])
    elif r < 0.12:
        out.append(f"replace {now} k{rng.randint(1, len(keys) + 1)}")
        ends.append(now + grace)
        keys.append("?")
    elif r < 0.17:
        out.append(f"change {now} {rng.choice(names)} {rng.choice(sorted(plans))}")
    elif r < 0.25:
        out.append(f"bill {rng.choice(names)} {now // month}")
    elif sent and r < 0.4:
        key, request, units = rng.choice(sent[-6:])
        if rng.random() < 0.4:
            key = f"k{rng.randint(1, len(keys))}"
        out.append(f"call {now} {key} {request} {units if rng.random() < 0.7 else units + 5}")
    else:
        k += 1
        units = rng.choice([1, 1, 2, 3, 7, 50, 333]) if kind != "big" else rng.randint(1, 10**9)
        sent.append((f"k{rng.randint(1, len(keys))}", f"q{k}", units))
        out.append(f"call {now} {sent[-1][0]} {sent[-1][1]} {units}")
out = out[:n - accounts] + [f"bill {a} {now // month}" for a in names]
print(len(out) + 1)
print(json.dumps({"grace": grace, "plans": plans}))
print("\n".join(out))
