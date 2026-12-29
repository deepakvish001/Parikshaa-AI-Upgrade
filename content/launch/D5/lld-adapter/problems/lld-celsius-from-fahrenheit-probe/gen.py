import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
probe, watched = True, False


def value():
    return rng.randint(32, 212) if probe else rng.randint(0, 100)


while len(rows) < q - 1:
    x = rng.random()
    if not rows or x < 0.08:
        probe = rng.random() < (0.8 if kind == "probe" else 0.5)
        rows.append(f"{'probe' if probe else 'meter'} {value()}")
    elif x < 0.3:
        rows.append(f"show {value()}")
    elif x < 0.42 or not watched:
        rows.append(f"watch {rng.randint(20, 70) if kind != 'wide' else rng.randint(0, 100)}")
        watched = True
    else:
        rows.append(rng.choice(["read", "check", "check", "asked"]))
rows.append("read")
print(q)
print("\n".join(rows))
