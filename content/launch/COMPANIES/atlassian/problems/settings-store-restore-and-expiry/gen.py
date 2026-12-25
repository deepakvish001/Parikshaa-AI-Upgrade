import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, keys, life, kind = A[1], A[2], A[3], A[4]
print(q)
out = []
for i in range(1, q + 1):
    r = rng.random()
    t = rng.randint(1, life)
    v = rng.randint(1, 9 if q < 100 else 10**6)
    if kind == "chain":
        if i <= q // 2:
            out.append(f"SET {i} {v} {10**6}")
        else:
            out.append("COUNT" if rng.random() < 0.5 else f"GET {keys}")
        continue
    if kind == "walk":
        # a long chain of SETs of few keys, then only COUNTs
        out.append(f"SET {rng.randint(1, keys)} {rng.randint(1, 9)} {10**6}" if i <= q // 2 else "COUNT")
        continue
    if kind == "branch":
        if i <= q // 3:
            out.append(f"SET {i} {v} {life}")
        elif i % 2 == 0:
            out.append(f"RESTORE {rng.randint(max(0, q // 3 - 50), q // 3)}")
        else:
            out.append("COUNT" if rng.random() < 0.5 else f"GET {rng.randint(1, max(1, q // 3))}")
        continue
    if r < 0.4:
        out.append(f"SET {rng.randint(1, keys)} {v} {t}")
    elif r < (0.65 if kind == "back" else 0.5):
        x = rng.randint(0, i - 1)
        if kind == "recent":
            x = max(0, i - 1 - rng.randint(0, 6))
        if kind == "zero" and rng.random() < 0.3:
            x = 0
        out.append(f"RESTORE {x}")
    elif r < 0.78:
        out.append(f"GET {rng.randint(1, keys)}")
    else:
        out.append("COUNT")
if not any(s[0] in "GC" for s in out):
    out[-1] = "COUNT"
print("\n".join(out))
