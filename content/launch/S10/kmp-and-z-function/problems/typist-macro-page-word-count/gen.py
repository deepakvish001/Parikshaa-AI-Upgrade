import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, m, kind = A[1], A[2], A[3]
def rand(size, letters="ab"):
    return "".join(rng.choice(letters) for _ in range(size))
rows = []
if kind in ("rand", "three"):
    letters = "ab" if kind == "rand" else "abc"
    base = min(q, len(letters))
    rows = ["L " + c for c in letters[:base]]
    for v in range(base + 1, q + 1):
        i = rng.randint(max(1, v - 4), v - 1)
        j = rng.randint(1, v - 1)
        if rng.random() < 0.5:
            i, j = j, i
        rows.append(f"C {i} {j}")
    p = rand(m, letters)
elif kind == "same":
    rows = ["L a"] + [f"C {v - 1} {v - 1}" for v in range(2, q + 1)]
    p = "a" * m
elif kind == "chain":
    rows = ["L a", "L b"][:q]
    for v in range(3, q + 1):
        rows.append(f"C {v - 1} {rng.choice([1, 2])}" if rng.random() < 0.5 else f"C {rng.choice([1, 2])} {v - 1}")
    p = ("ab" * m)[:m] if rng.random() < 0.5 else "a" * m
elif kind == "fib":
    rows = ["L b", "L a"][:q] + [f"C {v - 1} {v - 2}" for v in range(3, q + 1)]
    x, y = "b", "a"
    while len(y) < m:
        x, y = y, y + x
    p = y[:m]
elif kind == "per":
    rows = ["L a", "L b", "C 1 2"][:q]
    for v in range(4, q + 1):
        rows.append(f"C {v - 1} {v - 1}" if v % 3 else f"C {v - 1} 3")
    p = ("ab" * m)[:m]
else:
    rows = ["L a", "L b"][:q]
    for v in range(3, min(q, 14) + 1):
        rows.append(f"C {v - 1} {v - 1}" if v > 3 else "C 1 1")
    for v in range(15, q + 1):
        rows.append(f"C {v - 1} {rng.choice([2, v - 1])}")
    p = "a" * m
print(len(rows))
print("\n".join(rows))
print(p)
