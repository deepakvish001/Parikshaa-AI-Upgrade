import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = q > 200
users = max(2, q // 6) if big else rng.randint(2, 3)
pays = max(2, q // 3) if big else 5
top = 10**9 if kind in ("big", "replay") else 100
out = []


def uid():
    return rng.randint(1, users)


def amount():
    if kind == "big":
        return rng.choice([10**9, 10**9, 999999999, rng.randint(1, 10**9)])
    return rng.choice([rng.randint(1, 10), rng.randint(1, top), 10, top])


if kind == "replay":
    users = max(2, q // 100)
    for u in range(1, users + 1):
        out.append(f"OPEN {u}")
    while len(out) < q // 2:
        out.append(f"{rng.choice(['ADD', 'GIFT'])} {uid()} {10**9}")
    while len(out) < q:
        out.append(f"BALANCE {uid()}")
else:
    if kind != "errors":
        for u in range(1, users + 1):
            out.append(f"OPEN {u}")
            out.append(f"ADD {u} {amount()}")
            out.append(f"GIFT {u} {amount()}")
    names = ["OPEN", "ADD", "GIFT", "PAY", "REFUND", "SEND", "BALANCE"]
    weight = {"random": [1, 2, 2, 4, 3, 2, 2], "refunds": [0, 1, 1, 4, 7, 0, 2], "send": [0, 2, 3, 1, 1, 6, 2],
              "errors": [2, 1, 1, 3, 2, 2, 1], "big": [0, 4, 3, 3, 2, 2, 2], "fail": [0, 2, 1, 7, 2, 0, 1]}[kind]
    used = []
    while len(out) < q:
        c = rng.choices(names, weight)[0]
        u = uid() if rng.random() > 0.04 else users + 1
        if c in ("OPEN", "BALANCE"):
            out.append(f"{c} {u}")
        elif c in ("ADD", "GIFT"):
            out.append(f"{c} {u} {amount()}")
        elif c == "PAY":
            p = rng.randint(1, min(pays, 10**5))
            used.append(p)
            a = amount() * (3 if kind == "fail" else 1)
            out.append(f"PAY {p} {u} {min(a, 10**9)}")
        elif c == "REFUND":
            p = rng.choice(used) if used and rng.random() < 0.9 else rng.randint(1, pays)
            a = amount() if rng.random() < 0.5 else rng.randint(1, max(1, top // 3))
            out.append(f"REFUND {p} {a}")
        else:
            out.append(f"SEND {u} {uid()} {amount()}")
out = out[:q]
print(len(out))
print("\n".join(out))
