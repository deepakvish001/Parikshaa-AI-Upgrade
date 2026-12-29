import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
people = ["asha", "ravi", "meena", "john"]
shows = ["noon", "eve"]
rows, now, made, wait = [], 0, 0, 5


def start():
    global now, made, wait
    now, made, wait = rng.randint(0, 9), 0, rng.randint(2, 9)
    out = [f"new {wait}"]
    for s in shows:
        big = kind == "large"
        out += [f"show {s}", f"seats {s} silver {rng.randint(50, 200)} {40 if big else 3}", f"seats {s} gold {rng.randint(200, 400)} {20 if big else 2}"]
    return out + [f"wallet {p} {rng.randint(100, 1500)}" for p in people]


rows = start()
while len(rows) < q:
    x = rng.random()
    if (x < 0.01 and kind != "large") or now > 4900:
        rows += start()
        continue
    if rng.random() < 0.3:
        now += rng.randint(1, 3)
    show = rng.choice(shows) if rng.random() < 0.97 else "late"
    top = 60 if kind == "large" else 5
    if x < 0.4:
        k = rng.randint(1, 10 if kind == "large" else 3)
        seats = rng.sample(range(1, top + (2 if rng.random() < 0.1 else 1)), k)
        rows.append(f"hold {show} {rng.choice(people)} {now} {k} " + " ".join(map(str, seats)))
        made += 1
    elif x < 0.65:
        rows.append(f"pay {rng.randint(max(1, made // 3 - 4), made // 2 + 1)} {now}")
    elif x < 0.72:
        rows.append(f"release {rng.randint(max(1, made // 3 - 4), made // 2 + 1)} {now}")
    elif x < 0.8:
        rows.append(f"wallet {rng.choice(people)} {rng.randint(50, 900)}")
    elif x < 0.82:
        rows.append(rng.choice([f"show {show}", f"seats {show} gold 90 2"]))
    else:
        rows.append(f"free {show} {rng.choice(['silver', 'silver', 'gold'])} {now}")
print(q)
print("\n".join(rows[:q]))
