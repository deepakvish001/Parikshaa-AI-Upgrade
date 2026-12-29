import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows, ids, stopped = [], [], False
def plan(name):
    k = rng.choice({"mix": ["fixed", "doubling", "zigzag"], "retry": ["doubling", "doubling", "fixed"], "pause": ["fixed", "fixed", "zigzag"]}[kind])
    if k == "fixed":
        return f"plan {name} fixed {rng.randint(0, 5)} {rng.randint(0, 4)}"
    if k == "doubling":
        return f"plan {name} doubling {rng.randint(1, 5)} {rng.randint(1, 2)}"
    return f"plan {name} zigzag {rng.randint(1, 6)}"
def start():
    global stopped
    ids.clear()
    stopped = False
    rows.append("runner")
    rows.append(plan("p1"))
    rows.append(plan("p2"))
start()
left = 80
while len(rows) < q - 1:
    left -= 1
    if left < 0 and q < 900 and q - len(rows) > 40 and rng.random() < 0.03:
        start()
        left = 80
    some = rng.choice(ids[-6:]) if ids and rng.random() < 0.95 else "j0"
    x = rng.random()
    if x < 0.2:
        if ids and rng.random() < 0.06:
            name = some
        else:
            name = f"j{len(ids) + 1}"
            ids.append(name)
        if rng.random() < 0.15:
            nxt = f"j{len(ids) + 1}" if rng.random() < 0.9 else name
            if nxt != name:
                ids.append(nxt)
            rows.append(f"chain {name} {rng.randint(1, 3)} {rng.choice(['p1', 'p2'])} {nxt}")
        else:
            rows.append(f"job {name} {rng.randint(1, 3)} {rng.choice(['p1', 'p2'])} {rng.choice([0, 1, 2, 3, 10])}")
    elif x < 0.6:
        rows.append("tick")
    elif x < (0.76 if kind == "pause" else 0.68):
        rows.append(f"{rng.choice(['pause', 'resume'])} {some}")
    elif x < (0.84 if kind == "pause" else 0.74):
        if stopped or rng.random() < 0.4:
            rows.append("resumeall" if stopped or rng.random() < 0.2 else "pauseall")
            stopped = rows[-1] == "pauseall"
        else:
            rows.append("tick")
    elif x < 0.92:
        rows.append(f"state {some}")
    else:
        rows.append("ready")
rows = rows[:q - 1]
rows.append("ready")
print(q)
print("\n".join(rows))
