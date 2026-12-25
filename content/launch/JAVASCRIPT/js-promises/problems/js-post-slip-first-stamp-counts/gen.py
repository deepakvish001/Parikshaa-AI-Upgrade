import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, d, s, q, kind = A
rows = [f"{d} {s} {q}"]
weights = {"mix": [3, 2, 3, 2, 1, 3], "waits": [1, 1, 6, 1, 1, 4], "clash": [4, 4, 1, 1, 1, 2], "late": [2, 1, 4, 1, 1, 2], "asks": [1, 1, 2, 1, 1, 6]}[kind]
top = 3 if kind == "mix" else 1000
for k in range(q):
    cmd = rng.choices(["yes", "no", "wait", "open", "break", "ask"], weights)[0]
    if kind == "late" and k < q // 2 and cmd in ("open", "break"):
        cmd = "wait"
    if cmd in ("open", "break"):
        rows.append(f"{cmd} {rng.randint(1, s)} {rng.randint(0, top)}")
    elif cmd == "wait":
        rows.append(f"wait {rng.randint(1, d)} {rng.randint(1, s)}")
    elif cmd == "ask":
        rows.append(f"ask {rng.randint(1, d)}")
    else:
        rows.append(f"{cmd} {rng.randint(1, d)} {rng.randint(0, top)}")
print("\n".join(rows))
