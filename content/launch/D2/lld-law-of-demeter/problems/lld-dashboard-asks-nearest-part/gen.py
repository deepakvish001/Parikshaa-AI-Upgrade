import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
rows, names, tasks, watched, joined = [], {"member": [], "team": [], "project": [], "vendor": []}, [], [], set()
top = 1000 if big else 9
def make(k):
    name = f"{k[0]}{len(names[k]) + 1}"
    names[k].append(name)
    if k == "project":
        rows.append(f"project {name} {rng.randint(0, top)}")
    elif k == "vendor":
        rows.append(f"vendor {name} {rng.randint(1, 100 if big else 3)} {rng.randint(1, top)} {rng.randint(1, 365 if big else 30)}")
    else:
        rows.append(f"{k} {name}")
def add():
    group = rng.choice(["team", "team", "project"])
    part = rng.choice(["member", "member", "vendor"] if group == "team" else ["team", "team", "member", "vendor"])
    pair = (rng.choice(names[group]), rng.choice(names[part]))
    if pair not in joined:
        joined.add(pair)
        rows.append(f"add {pair[0]} {pair[1]}")
def watch():
    name = rng.choice(names[rng.choice(["project", "project", "team", "member", "vendor"])])
    watched.append(name)
    rows.append(f"watch {name}")
for k in ("project", "team", "member", "vendor", "member", "team"):
    make(k)
rows += ["add t1 m1", "add p1 t1", "watch p1"]
joined |= {("t1", "m1"), ("p1", "t1")}
watched.append("p1")
while len(rows) < q - 2:
    x = rng.random()
    if x < 0.06:
        make(rng.choice(["member", "team", "project", "vendor"]))
    elif x < 0.18:
        add()
    elif x < 0.32:
        tasks.append(f"k{len(tasks) + 1}")
        rows.append(f"task {tasks[-1]} {rng.choice(names['member'][:4])} {rng.randint(1, top)} {rng.randint(1, 365 if big else 30)}")
    elif x < 0.52 and tasks:
        rows.append(f"work {rng.choice(tasks[-5:])} {rng.randint(1, top)}")
    elif x < 0.55:
        rows.append(f"deliver {rng.choice(names['vendor'])}")
    elif x < 0.64:
        watch()
    elif x < 0.86:
        rows.append(f"line {rng.choice(watched + names['project'][-1:])}")
    else:
        rows.append("busiest")
rows += ["line p1", "busiest"]
print(len(rows))
print("\n".join(rows))
