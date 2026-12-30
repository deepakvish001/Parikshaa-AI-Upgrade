import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, total, s, line, kind = A[0], A[1], A[2], A[3], A[4], A[5]
names = ["darshan", "rooms", "prasad", "seva", "bus", "gifts", "music", "books"][:s]
left = total
rows = []
for name in names:
    keep = rng.randint(0, min(left, max(1, total // s)))
    left -= keep
    rows.append((name, keep, rng.randint(max(1, keep), max(1, keep, total * 2 // 3)), rng.randint(0, line)))
slow = rng.choice(names)
out, alive = [], []
for k in range(n):
    if alive and rng.random() < (0.42 if kind == "busy" else 0.5):
        i = rng.randrange(len(alive))
        if kind == "slow" and alive[i][1] == slow and rng.random() < 0.8:
            i = rng.randrange(len(alive))
        out.append(f"end {alive.pop(i)[0]}")
    else:
        name = slow if rng.random() < 0.35 else rng.choice(names)
        alive.append((f"p{k + 1}", name))
        out.append(f"new p{k + 1} {name}")
print(1 + s + len(out))
print(total, s)
for r in rows:
    print(*r)
print("\n".join(out))
