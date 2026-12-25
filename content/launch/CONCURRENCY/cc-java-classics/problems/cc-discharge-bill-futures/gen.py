import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, p = A[1], A[2]
words = ["lost", "down", "timeout", "locked"]
todo = {}
for i in range(1, p + 1):
    rec_ok = rng.randint(1, 100) <= {"norecord": 20, "calm": 100, "billfail": 100}.get(kind, 75)
    ins_ok = rng.randint(1, 100) <= {"noins": 15, "calm": 100}.get(kind, 75)
    bill_ok = rng.randint(1, 100) <= {"billfail": 20, "calm": 100}.get(kind, 75)
    big = 3 if kind == "small" else 100000
    chain = [f"record {i} " + (f"ok {rng.randint(0, big)}" if rec_ok else f"fail {rng.choice(words)}")]
    if rec_ok:
        chain.append(f"bill {i} " + (f"ok {rng.randint(0, big)}" if bill_ok else f"fail {rng.choice(words)}"))
    ins = f"ins {i} " + (f"ok {rng.randint(0, big)}" if ins_ok else f"fail {rng.choice(words)}")
    todo[i] = [chain, [ins]]
out = []
while any(c or s for c, s in todo.values()):
    live = [i for i in todo if todo[i][0] or todo[i][1]]
    i = max(live) if kind == "backwards" else rng.choice(live)
    sides = [s for s in todo[i] if s]
    if kind == "insfirst" and todo[i][1]:
        side = todo[i][1]
    elif kind == "inslast" and todo[i][0]:
        side = todo[i][0]
    else:
        side = rng.choice(sides)
    out.append(side.pop(0))
print(p, len(out))
print("\n".join(out))
