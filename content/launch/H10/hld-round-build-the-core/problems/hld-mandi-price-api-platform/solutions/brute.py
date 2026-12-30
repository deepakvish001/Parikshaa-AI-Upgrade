import json
from fractions import Fraction

q = int(input())
settings = json.loads(input())
events, keys, accepted = [], [], []      # (account, month chosen, plan) | [account, ends or None] | (account, now, key, request, units)


def plan_in(account, month):
    names = [p for a, m, p in events if a == account and m < month]
    return settings["plans"][names[-1]]


def alive(name, now):
    i = int(name[1:]) - 1
    return i < len(keys) and (keys[i][1] is None or now < keys[i][1])


for _ in range(q - 1):
    kind, *w = input().split()
    if kind == "open":
        events.append((w[0], -1, w[1]))
    elif kind == "change":
        events.append((w[1], int(w[0]) // 2592000, w[2]))
    elif kind == "make_key":
        keys.append([w[1], None])
        print(f"k{len(keys)}")
    elif kind == "replace":
        old = int(w[1][1:]) - 1
        if alive(w[1], int(w[0])) and keys[old][1] is None:
            keys[old][1] = int(w[0]) + settings["grace"]
            keys.append([keys[old][0], None])
            print(f"k{len(keys)}")
        else:
            print("no key")
    elif kind == "call":
        now, name, request, units = int(w[0]), w[1], w[2], int(w[3])
        if not alive(name, now):
            print(request, "bad key")
            continue
        account = keys[int(name[1:]) - 1][0]
        mine = [c for c in accepted if c[0] == account]
        if any(c[3] == request for c in mine):
            print(request, "ok")
        elif sum(c[1] // 60 == now // 60 for c in mine) >= plan_in(account, now // 2592000)["rate"]:
            print(request, "slow down")
        else:
            accepted.append((account, now, name, request, units))
            print(request, "ok")
    else:
        account, month = w[0], int(w[1])
        plan = plan_in(account, month)
        mine = [c for c in accepted if c[0] == account and c[1] // 2592000 == month]
        used = sum(c[4] for c in mine)
        charge = max(0, -(-(used - plan["free"]) * plan["price"] // 1000))
        names = sorted({c[2] for c in mine}, key=lambda k: int(k[1:]))
        exact = [Fraction(charge * sum(c[4] for c in mine if c[2] == k), used) for k in names]
        amounts = [int(x) for x in exact]
        while sum(amounts) < charge:
            gaps = [x - a for x, a in zip(exact, amounts)]
            amounts[gaps.index(max(gaps))] += 1
        print(account, "total", plan["fee"] + charge, *(f"{k}={a}" for k, a in zip(names, amounts)))
