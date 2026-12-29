import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
keys = ["a", "q", "mail", "sms-1", "pay", "b", "r"]
rows, broken = [], set()
while len(rows) < q - 1:
    k = rng.choice(keys)
    crowd = {"calm": 0.1, "mix": 0.35, "race": 0.7}[kind]
    if rng.random() < crowd and k not in broken:
        other = {"a": "q", "q": "a", "b": "r", "r": "b"}.get(k) or rng.choice(keys)
        if rng.random() < 0.5 and other != k and other not in broken:
            rows.append(f"pair {k} {other}")
        else:
            if rng.random() < 0.6 and len(rows) < q - 2:
                rows.append(f"forget {k}")
            rows.append(f"crowd {k} {rng.randint(2, 8)}")
    else:
        op = rng.choice(["get", "get", "get", "forget", "size", "fail"])
        if op == "fail":
            broken.add(k)
        elif op == "get":
            broken.discard(k)
        rows.append("size" if op == "size" else f"{op} {k}")
rows.append("size")
print(len(rows))
print("\n".join(rows))
