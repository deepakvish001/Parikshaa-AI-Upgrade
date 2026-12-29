import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, workers, kind = A[0], A[1], A[2], A[3]
top = 9999 if kind in ("big", "chain") else 30
longest = {"big": 60, "chain": 40}.get(kind, 7)
def plain():
    return ("x" if rng.random() < (0.35 if kind == "errors" else 0.12) else "") + str(rng.randint(0, top))
def jobs(n):
    out, row = [], 0
    for i in range(n):
        if i < n - 1 and row < workers - 1 and rng.random() < (0.7 if kind == "chain" else 0.3):
            out.append("w" + str(rng.randint(0, top)))
            row += 1
        else:
            out.append(plain())
            row = 0
    return out
print(q, workers)
for i in range(q):
    x = rng.random()
    if (i >= q - 3 and x < 0.4 and kind != "chain") or (kind == "closes" and i >= q // 2 and x < 0.3):
        print("close")
    elif workers >= 2 and x < (0.7 if kind == "both" else 0.25):
        n = rng.randint(1, min(longest, 30))
        print("both", *(plain() for _ in range(n)), "/", *(plain() for _ in range(rng.randint(1, min(longest, 30)))))
    else:
        print(*["run"] + jobs(rng.randint(0, longest)))
