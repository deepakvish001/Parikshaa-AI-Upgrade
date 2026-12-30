import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, seats, stops, keep, age, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out, names, now, k = [], [], 0, 0

def journey():
    if kind == "short":
        a = rng.randint(0, stops - 2)
        return a, min(stops - 1, a + rng.randint(1, 3))
    a, b = sorted(rng.sample(range(stops), 2))
    return a, b

pairs = [journey() for _ in range(3)]
while len(out) < n:
    steps = [0, 0, 0, 1, 1, 2]
    if kind == "slow":
        steps = [0, 1, 1, 2, max(1, keep // 2), keep]
    if kind == "crowd":
        steps = [0] * 5 + [1]
    now += rng.choice(steps)
    dice = rng.random()
    recent = names[-max(4, seats * 2):]
    if dice < 0.44 or not names:
        if names and rng.random() < 0.25:
            name = rng.choice(recent)
        else:
            k += 1
            name = f"p{k}"
            names.append(name)
        a, b = rng.choice(pairs) if rng.random() < 0.3 else journey()
        out.append(f"hold {now} {name} {a} {b}")
    elif dice < 0.62:
        out.append(f"pay {now} {rng.choice(recent)}")
    elif dice < 0.80:
        out.append(f"cancel {now} {rng.choice(recent)}")
    else:
        a, b = rng.choice(pairs) if rng.random() < 0.8 else journey()
        out.append(f"count {now} {a} {b}")
print(len(out) + 1)
print(seats, stops, keep, age)
print("\n".join(out))
