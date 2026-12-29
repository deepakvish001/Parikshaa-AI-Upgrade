import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names, cost, rows = ["a", "b", "c", "d", "e"], {}, []


def block(deep, room):
    words, price = [], 0
    for _ in range(rng.randint(0 if deep else 1, 4)):
        if len(words) > room:
            break
        x = rng.random()
        if x < 0.35:
            words += ["forward", str(rng.randint(0, 20 if kind == "large" else 5))]
            price += 1
        elif x < 0.6 or deep == 4:
            words.append(rng.choice(["left", "right"]))
            price += 1
        else:
            inner, p = block(deep + 1, room - len(words) - 6)
            times = rng.choice([0, 1, 2, 2, 3, 4])
            words += ["repeat", str(times), "{"] + inner + ["}"]
            price += times * (p + 1)
    return words, price


while len(rows) < q - 1:
    x, s = rng.random(), rng.choice(names)
    if not cost or x < 0.25:
        words, p = block(0, 30)
        if words and len(words) <= 60 and p <= 500:
            rows.append(f"read {s} " + " ".join(words))
            cost[s] = p
    elif x < 0.32:
        rows.append(f"hop {s} {rng.randint(0, 9)}")
        cost[s] = 4
    elif x < 0.45:
        t, times = rng.choice(list(cost)), rng.choice([0, 1, 2, 3, 5])
        if times * (cost[t] + 1) <= 500:
            rows.append(f"wrap {s} {times} {t}")
            cost[s] = times * (cost[t] + 1)
    elif x < 0.72:
        rows.append(f"go {rng.choice(list(cost))}")
    elif x < 0.75:
        rows.append("home")
    elif kind != "large" or x < 0.85:
        rows.append(f"log {rng.choice(list(cost))}")
rows.append(f"log {rng.choice(list(cost))}")
print(q)
print("\n".join(rows))
