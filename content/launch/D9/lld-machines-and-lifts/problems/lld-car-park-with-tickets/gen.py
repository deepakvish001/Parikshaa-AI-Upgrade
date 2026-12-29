import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
sizes = ["bike", "car", "truck"]
names = ["north", "south"] if kind != "one" else ["north"]
top = 6 if kind == "large" else 2
plates = [f"p{i}" for i in range(60 if kind == "large" else 9)]
rows, state, now = [], {}, 0
cur = None


def level():
    spots = [rng.randint(0, top) for _ in range(3)]
    cur["levels"].append([True, spots])
    rows.append("level " + " ".join(map(str, spots)))


def go(name):
    global cur
    rows.append(f"at {name}")
    if name not in state:
        state[name] = {"levels": [], "in": {}, "last": 0}
    cur = state[name]


def park(plate, k):
    if plate in cur["in"].values():
        return
    for s in range(k, 3):
        for lv in cur["levels"]:
            if lv[0] and lv[1][s] > 0:
                lv[1][s] -= 1
                cur["last"] += 1
                cur["in"][cur["last"]] = plate
                cur.setdefault("spot", {})[cur["last"]] = (lv, s)
                return


go("north")
while len(rows) < q - 1:
    x = rng.random()
    now += rng.choice([0, 1, 5, 20, 60, 61]) if now < 90000 else 0
    if len(cur["levels"]) < 2 or (x < 0.03 and len(cur["levels"]) < 8):
        level()
    elif x < 0.09:
        go(rng.choice(names))
    elif x < 0.13:
        rows.append("rates " + " ".join(str(rng.randint(1, 60)) for _ in range(3)))
    elif x < 0.19:
        rows.append(f"hourly {rng.choice([0, 10, 60, 90])}" if rng.random() < 0.75 else f"flat {rng.randint(1, 90)}")
    elif x < 0.25:
        i = rng.randint(1, len(cur["levels"]) + (rng.random() < 0.1))
        is_open = rng.random() < 0.6
        rows.append(f"{'open' if is_open else 'close'} {i}")
        if i <= len(cur["levels"]):
            cur["levels"][i - 1][0] = is_open
    elif x < 0.55:
        plate, k = rng.choice(plates), rng.randint(0, 2)
        rows.append(f"park {plate} {sizes[k]} {now}")
        park(plate, k)
    elif x < 0.78:
        inside = list(cur["in"])
        t = rng.choice(inside) if inside and rng.random() < 0.9 else rng.randint(1, cur["last"] + 1)
        rows.append(f"leave {t} {now}")
        if t in cur["in"]:
            del cur["in"][t]
            lv, s = cur["spot"][t]
            lv[1][s] += 1
    elif x < 0.9:
        rows.append(f"where {rng.choice(plates)}")
    else:
        rows.append(f"free {rng.choice(sizes)}")
rows.append("free car")
print(q)
print("\n".join(rows))
