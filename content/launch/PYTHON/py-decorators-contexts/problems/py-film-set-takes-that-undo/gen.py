import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
keys = ["lamp", "cape", "sword", "mask"][: rng.randint(1, 4)]
steps = []
depth = 0
cap = 100 if kind == "deep" else 6
while len(steps) + depth < q:
    room = q - len(steps) - depth
    r = rng.random()
    if kind == "deep" and len(steps) < q // 3 and room >= 2 and depth < cap:
        steps.append(("hard" if rng.random() < 0.85 else "soft") + " t%d" % len(steps))
        depth += 1
    elif r < (0.25 if kind != "flat" else 0) and room >= 2 and depth < cap:
        w = 0.9 if kind == "soft" else 0.1 if kind == "hard" else 0.5
        steps.append(("soft" if rng.random() < w else "hard") + " t%d" % len(steps))
        depth += 1
    elif r < 0.4 and depth:
        steps.append("end")
        depth -= 1
    elif r < (0.55 if kind in ("cuts", "soft", "hard", "deep") else 0.47) and kind != "calm":
        steps.append("cut")
    elif r < 0.62:
        steps.append("see " + rng.choice(keys))
    elif r < (0.75 if kind == "drops" else 0.66):
        steps.append("drop " + rng.choice(keys))
    else:
        steps.append("put %s i%d" % (rng.choice(keys), rng.randint(1, 9)))
steps += ["end"] * depth
print(len(steps))
print("\n".join(steps))
