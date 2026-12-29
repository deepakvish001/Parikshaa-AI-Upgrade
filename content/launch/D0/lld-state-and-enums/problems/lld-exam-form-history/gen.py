import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
people = {"f1": "asha", "f2": "ravi", "f3": "meena"}
if kind == "single":
    people = {"f1": "asha"}
office = ["clerk", "head"]
towns = ["pune", "nashik", "satara", "thane"]
rows, state, last = [], {}, {}
sure = {"single": 0.75, "mix": 0.7, "wild": 0.3, "locks": 0.8}[kind]
while len(rows) < q - 1:
    f = rng.choice(list(people))
    s = people[f]
    if f not in state or rng.random() < (0.01 if kind == "locks" else 0.05):
        rows.append(f"form {f} {s}")
        state[f] = "NEW"
        continue
    x = rng.random()
    if x < 0.18:
        rows.append(rng.choice(["state ", "history "]) + f)
        continue
    now = state[f]
    if rng.random() < sure:
        if now == "NEW":
            rows.append(f"centre {f} {s} {rng.choice(towns)}")
            state[f] = "DRAFT"
        elif now == "DRAFT":
            rows.append(f"submit {f} {s}")
            state[f] = "SUBMITTED"
        elif now == "SUBMITTED" and rng.random() < 0.5:
            rows.append(f"correct {f} {s} {rng.choice(towns)}")
            state[f] = "CORRECTED"
        elif now in ("SUBMITTED", "CORRECTED"):
            who = rng.choice(office)
            rows.append(f"lock {f} {who}")
            last[f] = (who, now)
            state[f] = "LOCKED"
        else:
            rows.append(f"unlock {f} {last[f][0]}")
            state[f] = last[f][1]
        continue
    # a call that is refused: a wrong state, a wrong person or no centre
    who = rng.choice([s] + office + ["asha", "ravi"])
    right = {"NEW": ["lock", "unlock", "correct"], "DRAFT": ["lock", "unlock", "correct"],
             "SUBMITTED": ["submit", "centre", "unlock"], "CORRECTED": ["submit", "centre", "unlock", "correct"],
             "LOCKED": ["submit", "centre", "lock", "correct"]}[now]
    c = rng.choice(right)
    if rng.random() < 0.5:
        if now == "NEW":
            c = "submit"
        elif now == "DRAFT":
            c, who = rng.choice(["submit", "centre"]), rng.choice(office)
        elif now == "SUBMITTED":
            c = rng.choice(["lock", "correct"])
            who = s if c == "lock" else rng.choice(office)
        elif now == "CORRECTED":
            c, who = "lock", s
        else:
            c, who = "unlock", rng.choice([p for p in office + [s] if p != last[f][0]])
    rows.append(f"{c} {f} {who}" + (f" {rng.choice(towns)}" if c in ("centre", "correct") else ""))
rows.append("history " + rng.choice(list(state)))
print(q)
print("\n".join(rows))
