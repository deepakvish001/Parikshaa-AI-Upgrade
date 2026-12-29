import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, keep, kind = A[0], A[1], A[2], A[3]
items = ["shirt", "tie", "belt"]
out, now, past, k = [], 0, [], 0
for it in items:
    out.append(f"stock {it} {rng.randint(1, 6)}")
def body(item, count, turn):
    a, b = f'"item":"{item}"', f'"count":{count}'
    return "{" + (b + "," + a if turn else a + "," + b) + "}"
while len(out) < n:
    r = rng.random()
    now += rng.choice([0, 1, 2, max(1, keep // 3)])
    if r < 0.12:
        out.append(f"stock {rng.choice(items)} {rng.randint(1, 5)}")
    elif r < (0.30 if kind == "down" else 0.18):
        out.append(rng.choice(["down", "up", "up"]))
    elif past and r < 0.75:
        t, who, key, item, count = rng.choice(past[-6:])
        z = rng.random()
        if z < 0.15:
            who = rng.choice(["asha", "ravi", "meena"])
        elif z < 0.30:
            count = count % 3 + 1
        elif z < 0.45:
            now = max(now, t + keep - rng.randint(0, 1))
        out.append(f"ask {now} {who} {key} {body(item, count, rng.random() < 0.4)}")
    else:
        k += 1
        who, item, count = rng.choice(["asha", "ravi", "meena"]), rng.choice(items), rng.randint(1, 3)
        key = f"k{k}" if kind != "few" else f"k{rng.randint(1, 4)}"
        past.append((now, who, key, item, count))
        out.append(f"ask {now} {who} {key} {body(item, count, False)}")
print(len(out) + 1)
print(keep)
print("\n".join(out))
