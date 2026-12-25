import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2]
q = A[1]
out = []
if kind == "climb" or kind == "climbbonus":
    half = q // 2
    for i in range(half):
        out.append(f"OPEN {100000 - i} {rng.randint(0, 3)}")
    f = 10
    for i in range(q - half):
        if i % 50 == 49:
            out.append("TOTAL")
        elif kind == "climbbonus" and i % 3 == 0:
            out.append(f"BONUS {rng.randint(1, 3)}")
            f += 3
        else:
            f += rng.randint(1, 9)
            out.append(f"FLOOR {f}")
elif kind == "huge":
    half = q // 2
    for i in range(half):
        out.append(f"OPEN {i + 1} {10**6}")
    f = 10**8
    for i in range(q - half):
        c = i % 4
        if c == 0:
            f = min(10**9, f + 10**7)
            out.append(f"FLOOR {f}")
        elif c == 1:
            out.append("BONUS 100000")
        elif c == 2:
            out.append(f"PAY {rng.randint(1, half)} {10**9}")
        else:
            out.append("TOTAL")
else:
    ids = {"tiny": 2, "small": 5, "split": 6, "open": 8, "errors": 4, "bonus": 5, "mix": 3000, "wide": 100000, "churn": 40}.get(kind, 6)
    big = kind in ("mix", "wide", "churn")
    top = 10**6 if big else 12
    weights = {"OPEN": 4, "PAY": 3, "CLOSE": 1, "BAL": 2, "BONUS": 1, "FLOOR": 2, "TOTAL": 1}
    if kind == "split":
        weights.update(PAY=5, FLOOR=4, CLOSE=2)
    if kind == "open":
        weights.update(OPEN=6, FLOOR=3, CLOSE=2)
    if kind == "errors":
        weights.update(CLOSE=3, PAY=5)
    if kind == "bonus":
        weights.update(BONUS=4)
    if kind == "mix" or kind == "wide":
        weights.update(OPEN=8)
    ops = list(weights)
    w = [weights[o] for o in ops]
    for i in range(q):
        op = rng.choices(ops, w)[0]
        key = rng.randint(1, ids)
        if op == "OPEN":
            out.append(f"OPEN {key} {rng.randint(0, top)}")
        elif op == "PAY":
            x = rng.randint(1, top) * rng.choice([1, -1])
            out.append(f"PAY {key} {x}")
        elif op in ("CLOSE", "BAL"):
            out.append(f"{op} {key}")
        elif op == "BONUS":
            out.append(f"BONUS {rng.randint(1, 100000 if big else 5)}")
        elif op == "FLOOR":
            out.append(f"FLOOR {rng.randint(0, top * 3 if big else 30)}")
        else:
            out.append("TOTAL")
print(len(out))
print("\n".join(out))
