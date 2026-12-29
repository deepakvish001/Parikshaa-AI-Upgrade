import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["maths", "hindi", "art", "music", "games"]
size = {"few": 3, "mix": 5, "large": 50}[kind]
step = 1440 // size
rows, held = [], 0
def times(slot):
    a = slot * step + rng.randint(0, step // 3)
    b = min(1440, a + rng.randint(1, step - step // 3))
    if rng.random() < 0.06 / size:
        a, b = b, a
    if rng.random() < 0.15 / size:
        b = min(1440, b + step)
    return a, b
order = list(range(size))
rng.shuffle(order)
for slot in order:
    if len(rows) < q - 4:
        a, b = times(slot)
        rows.append(f"put {rng.choice(pool)} {a} {b}")
        held += 1
place = order[:held]
if len(rows) < q - 3:
    rows.append("build")
while len(rows) < q - 2:
    x = rng.random()
    if x < 0.2 and place:
        i = rng.randrange(len(place))
        a, b = times(place[i])
        rows.append(f"edit {i + 1} {a} {b}")
    elif x < 0.25 and place:
        i = rng.randrange(len(place))
        place.pop(i)
        rows.append(f"drop {i + 1}")
    elif x < 0.35 and len(place) < size:
        slot = rng.choice([s for s in range(size) if s not in place])
        place.append(slot)
        a, b = times(slot)
        rows.append(f"put {rng.choice(pool)} {a} {b}")
    elif x < 0.5:
        rows.append("build")
    elif x < 0.6:
        rows.append("busy")
    elif x < 0.75:
        rows.append(f"at {rng.randint(0, 1440)}")
    elif x < 0.85:
        rows.append(f"smudge {rng.randint(1, size)} {rng.randint(0, 1440)} {rng.randint(0, 1440)}")
    elif x < 0.92:
        rows.append("draft")
    else:
        rows.append("periods")
rows += ["draft", "periods"]
print(q)
print("\n".join(rows))
