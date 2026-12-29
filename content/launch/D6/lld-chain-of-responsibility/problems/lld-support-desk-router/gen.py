import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
topics = ["card", "bus", "login", "refund", "mess"]
rows, agents, robots, ids, made = [], [], [], [], 0
hours = [2, 7, 9, 12, 18, 23]


def desk():
    if rng.random() < (0.5 if kind == "robot" else 0.2):
        robots.append(f"r{len(robots) + 1}")
        rows.append(f"robot {robots[-1]} {rng.randint(1, 3)}")
        return
    agents.append(f"a{len(agents) + 1}")
    lo, hi = rng.choice(hours), rng.choice(hours)
    if kind == "night" and lo < hi:
        lo, hi = hi, lo
    if kind == "full" and rng.random() < 0.6:
        hi = lo
    limit = rng.randint(3, 12) if kind != "large" else rng.randint(20, 100)
    rows.append(f"agent {agents[-1]} {lo} {hi} {limit} {' '.join(rng.sample(topics, rng.randint(1, 3)))}")


for _ in range(15 if kind == "large" else rng.randint(2, 5)):
    desk()
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.02 and len(agents) + len(robots) < 20:
        desk()
    elif x < 0.12:
        rows.append(f"time {rng.choice(hours) if rng.random() < 0.7 else rng.randint(0, 23)}")
    elif x < 0.52:
        if ids and rng.random() < 0.12:
            name = rng.choice(ids)
        else:
            made += 1
            name = f"t{made}"
            ids.append(name)
        rows.append(f"route {name} {rng.choice(topics)} {rng.choice([1, 1, 2, 3, 4, rng.randint(1, 9)])}")
    elif x < 0.7 and ids:
        rows.append(f"close {rng.choice(ids[-12:])}")
    elif x < 0.82:
        rows.append("retry")
    elif x < 0.88:
        rows.append("waiting")
    elif x < 0.95 and agents:
        rows.append(f"load {rng.choice(agents)}")
    elif robots:
        rows.append(f"offers {rng.choice(robots)}")
rows = rows[:q - 1]
rows.append("waiting")
print(q)
print("\n".join(rows))
