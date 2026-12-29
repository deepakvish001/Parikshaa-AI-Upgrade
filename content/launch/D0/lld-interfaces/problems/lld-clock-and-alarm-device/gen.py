import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows, clocks, alarms, bells, n = [], [], [], [], 0
def device():
    global n
    n += 1
    k = rng.choice(["alarm", "alarm", "alarm", "wall", "slow", "bell"] if kind != "roles" else ["alarm"])
    start = rng.randint(0, 1439)
    if k == "bell":
        rows.append(f"bell b{n}")
        bells.append(f"b{n}")
        alarms.append(f"b{n}")
    elif k == "alarm":
        rows.append(f"alarm a{n} {start} {rng.choice(['clocks', 'alarms', 'both'])}")
        clocks.append(f"a{n}")
        alarms.append(f"a{n}")
        rows.append(f"wake a{n} {(start + rng.randint(0, 30)) % 1440}")
    else:
        rows.append(f"{k} c{n} {start}")
        clocks.append(f"c{n}")
for _ in range(3):
    device()
most = 5000 if kind == "days" else 900
while len(rows) < q - 2:
    x = rng.random()
    if x < 0.08 and n < 20:
        device()
    elif x < 0.14 and bells:
        rows.append("press " + rng.choice(bells))
    elif x < 0.26 and alarms:
        rows.append(f"wake {rng.choice(alarms)} {rng.randint(0, 1439)}")
    elif x < 0.3 and alarms:
        rows.append("off " + rng.choice(alarms))
    elif x < 0.4 and clocks:
        rows.append(f"move {rng.choice(clocks)} {rng.randint(1, most)}")
    elif x < 0.48 and clocks:
        rows.append("now " + rng.choice(clocks))
    elif x < 0.72:
        rows.append(f"advance {rng.randint(1, most)}")
    else:
        rows.append(rng.choice(["times", "rings", "rings"]))
rows += ["times", "rings"]
print(len(rows))
print("\n".join(rows))
