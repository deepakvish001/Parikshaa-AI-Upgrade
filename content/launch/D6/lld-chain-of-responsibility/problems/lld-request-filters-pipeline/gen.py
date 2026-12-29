import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
paths = ["fees", "fees-old", "marks", "bus", "bus-2"]
users = ["guest", "guest", "asha", "ravi"]
rows, pipes, filters, used = [], [], [], {}
for i in range(rng.randint(2, 3) if kind != "deep" else 10):
    name = f"p{i + 1}"
    if pipes and (kind == "deep" or rng.random() < 0.3):
        rows.append(f"over {name} {pipes[-1]}")
    else:
        rows.append(f"pipe {name} {rng.choice([2, 2, 3]) if kind == 'busy' or rng.random() < 0.6 else 0}")
    pipes.append(name)
    used[name] = 0
kinds = {"busy": ["memory", "retry", "retry", "guard", "rename"], "mix": ["memory", "retry", "guard", "rename"],
         "deep": ["guard", "rename", "rename", "memory", "retry"]}[kind]
for i in range(rng.randint(5, 8) if kind != "deep" else 20):
    name, what = f"f{i + 1}", kinds[i % len(kinds)]
    more = {"guard": " " + rng.choice(["fees", "bus", "bus-2", "m"]), "memory": "", "retry": "",
            "rename": " " + " ".join(rng.sample(paths, 2))}[what]
    rows.append(f"{what} {name}{more}")
    filters.append(name)


def use():
    pipe = rng.choice(pipes)
    if used[pipe] < 10:
        used[pipe] += 1
        rows.append(f"use {pipe} {rng.choice(filters)}")


for _ in range(80 if kind == "deep" else 6):
    use()
rows.append("ask guest fees")
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.05:
        use()
    elif x < 0.3:
        rows.append(f"ask {rng.choice(users)} {rng.choice(paths)}")
    elif x < 0.85:
        rows.append(f"send {pipes[-1] if kind == 'deep' and rng.random() < 0.5 else rng.choice(pipes)}")
    else:
        rows.append("path")
rows = rows[:q - 1]
rows.append("path")
print(q)
print("\n".join(rows))
