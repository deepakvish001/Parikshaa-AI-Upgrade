import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
top = {"large": 1000000, "tiny": 4}.get(kind, 40)
names = ["asha", "bolt", "comet", "dhruv", "ekta", "falcon"]
if kind == "large":
    names = [f"obj{i}" for i in range(30)]
alive, rows = set(), []


def make(name):
    k = rng.choice(["rock", "ship", "mine", "cloud"] if kind != "cloud" else ["rock", "ship", "mine", "cloud", "cloud"])
    n = "" if k == "cloud" else f" {rng.randint(top // 2 if k == 'ship' else 1, top)}"
    rows.append(f"{k} {name}{n}")
    alive.add(name)


for name in names[: max(2, min(len(names), q // 3))]:
    make(name)
here = sorted(alive)
while len(rows) < q:
    x = rng.random()
    if x < 0.4:
        make(rng.choice(here))
    elif x < 0.93:
        a, b = rng.sample(here, 2)
        rows.append(f"meet {a} {b}")
    else:
        rows.append(f"life {rng.choice(here)}")
rows[-1] = f"meet {here[0]} {here[1]}"
print(q)
print("\n".join(rows))
