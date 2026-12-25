import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
up = [0]
col = "".join(rng.choice("RB") for _ in range(n))
for i in range(1, n + 1):
    if kind in ("random", "red", "sweep"):
        up.append(rng.randint(0, i - 1))
    elif kind == "deep":
        up.append(rng.randint(max(0, i - 4), i - 1))
    elif kind in ("path", "path-red", "zigzag"):
        up.append(i - 1)
    elif kind == "flat":
        up.append(0 if rng.random() < 0.9 else rng.randint(0, i - 1))
    elif kind in ("two", "two-close"):
        up.append(max(0, i - 2))
    elif kind == "bush":
        up.append((i - 1) // 2)
if kind == "red":
    col = "".join("R" if rng.random() < 0.9 else "B" for _ in range(n))
if kind == "path-red":
    col = "R" * n
if kind == "zigzag":
    col = ("RB" * n)[:n]
if kind == "bush":
    col = ("RB" * n)[:n]
if kind == "two":
    # two poles that are exact opposites all the way up
    one = [rng.choice("RB") for _ in range(n // 2 + 1)]
    col = "".join(one[i // 2] if i % 2 == 0 else "RB"[one[i // 2] == "R"] for i in range(n))
if kind == "two-close":
    # opposites up to the last few beads
    one = [rng.choice("RB") for _ in range(n // 2 + 1)]
    col = "".join(one[i // 2] if i % 2 == 0 or i > n - 5 else "RB"[one[i // 2] == "R"] for i in range(n))
print(n)
print(*up[1:])
print(col)
