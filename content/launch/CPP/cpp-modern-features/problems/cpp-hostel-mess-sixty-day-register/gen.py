import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
n = A[1]
q = A[2]
out = [f"{n} {q}"]
words = {"mix": "mark mark mark unmark flip days both nobody full show",
         "full": "flip mark unmark full full days both show",
         "nobody": "mark mark unmark nobody nobody flip",
         "show": "mark show show unmark flip",
         "low": "mark unmark days both nobody show"}[kind].split()
for i in range(q):
    c = rng.choice(words)
    s = rng.randint(1, n)
    if c in ("mark", "unmark"):
        day = rng.choice([1, 2, 32, 33, 59, 60]) if kind in ("full", "low") or rng.random() < 0.3 else rng.randint(1, 60)
        if kind == "low": day = rng.randint(1, 5)
        out.append(f"{c} {s} {day}")
    elif c == "both": out.append(f"both {s} {rng.randint(1, n)}")
    elif c == "nobody": out.append("nobody")
    else: out.append(f"{c} {s}")
print("\n".join(out))
