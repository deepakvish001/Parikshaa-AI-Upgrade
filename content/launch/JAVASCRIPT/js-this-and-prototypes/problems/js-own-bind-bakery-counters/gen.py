import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
lines = []
made = []
if kind == "long":
    lines.append(["bind", 0, 1, 25000] + [rng.randint(0, 1000) for _ in range(25000)])
    made.append(1)
    for i in range(q - 1):
        lines.append(["run", 1, 0])
else:
    size = 60 if kind == "big" else 3
    depth = []
    for i in range(q):
        if kind == "onlybind" or not made or rng.randint(1, 100) <= 35:
            f = rng.randint(0, len(made))
            if kind == "chain":
                f = len(made)
            if f and depth[f - 1] >= 50:
                f = 0
            k = 0 if kind == "nopreset" else rng.randint(0, size if kind != "chain" else 2)
            lines.append(["bind", f, rng.randint(1, n), k] + [rng.randint(0, 9) for _ in range(k)])
            depth.append(depth[f - 1] + 1 if f else 1)
            made.append(1)
        else:
            f = 1 if kind == "same" else rng.randint(1, len(made))
            k = rng.randint(0, size)
            give = kind == "give" or (kind != "run" and rng.randint(0, 1))
            head = ["give", f, rng.randint(1, n), k] if give else ["run", f, k]
            lines.append(head + [rng.randint(0, 1000 if kind == "big" else 9) for _ in range(k)])
print(n, len(lines))
for t in lines:
    print(*t)
