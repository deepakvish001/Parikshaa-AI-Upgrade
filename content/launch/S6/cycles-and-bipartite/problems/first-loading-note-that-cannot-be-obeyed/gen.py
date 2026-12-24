import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
van = [rng.randint(0, 1) for _ in range(n + 1)]
out = []
def fair(x, y):
    return (x, y, "D" if van[x] != van[y] else "S")
if kind == "chain":
    out = [fair(i, i + 1) for i in range(1, min(n, m + 1))]
elif kind in ("chainbad", "starbad"):
    if kind == "chainbad":
        out = [fair(i, i + 1) for i in range(1, min(n, m))]
    else:
        out = [fair(1, i) for i in range(2, min(n, m) + 1)]
    x, y, k = fair(n - 1, n) if kind == "chainbad" else fair(2, n)
    out.append((x, y, "S" if k == "D" else "D"))
else:
    for _ in range(m):
        x, y = rng.sample(range(1, n + 1), 2)
        out.append(fair(x, y))
    if kind == "onebad":
        at = rng.randint(m // 2, m - 1)
        x, y, k = out[at]
        out[at] = (x, y, "S" if k == "D" else "D")
    elif kind == "wild":
        out = [(x, y, rng.choice("SD")) for x, y, k in out]
print(n, len(out))
for x, y, k in out:
    print(x, y, k)
