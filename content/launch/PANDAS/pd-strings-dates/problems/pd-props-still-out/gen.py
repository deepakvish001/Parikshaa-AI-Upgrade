import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, kind = A[1], A[2], A[3]
print(t)
def typed(dept, num):
    d = "".join(c.lower() if rng.random() < 0.5 else c for c in dept)
    k = str(num).zfill(rng.randint(1, 4))
    pad = 0 if kind == "clean" else 3
    s = [" " * rng.choice([0, 0, rng.randint(0, pad)]) for _ in range(4)]
    return "|" + s[0] + d + s[1] + "-" + s[2] + k + s[3] + "|"
for _ in range(t):
    if kind == "full":
        n = hi // 2
        m = hi - n
    else:
        n = rng.randint(0, hi)
        m = rng.randint(0, hi)
    depts = ["CAM"] if kind == "onedept" else ["C", "CA", "CAM", "ART", "SFX"]
    top = 12 if kind in ("small", "onedept", "clean") else 9999
    pool = [(rng.choice(depts), rng.randint(1, top)) for _ in range(max(1, (n + m) // 4))]
    pool += [("C", 7), ("C", 70), ("C", 700)]
    print(n, m)
    for _ in range(n + m):
        print(typed(*rng.choice(pool)))
