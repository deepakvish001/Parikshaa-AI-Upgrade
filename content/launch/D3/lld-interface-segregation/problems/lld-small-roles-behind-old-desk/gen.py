import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
items = [f"i{k}" for k in range(30 if kind == "many" else 4)]
big = 1000 if kind == "many" else 9


def shelf():
    room = rng.randint(5000, 100000) if kind == "many" else rng.randint(8, 20 if kind == "tight" else 60)
    return f"shelf {room} {rng.randint(1, big)}"


rows = [shelf()]
while len(rows) < q - 1:
    x, item, n = rng.random(), rng.choice(items), rng.randint(1, big)
    if x < 0.02:
        rows.append(shelf())
    elif x < 0.2:
        rows.append(f"add {item} {n}")
    elif x < 0.32:
        rows.append(f"sell {item} {n}")
    elif x < 0.46:
        rows.append(f"exchange {rng.choice(items)} {item} {n}")
    elif x < 0.54:
        rows.append(f"clear {item}")
    elif x < 0.64:
        rows.append(f"refill {item}")
    elif x < 0.72:
        rows.append(f"receive {item} {n}")
    elif x < 0.78:
        rows.append(f"issue {item} {n}")
    elif x < 0.88:
        rows.append(f"stockof {item}")
    elif x < 0.92:
        rows.append(f"count {item}")
    else:
        rows.append("diary")
rows.append("diary")
print(q)
print("\n".join(rows))
