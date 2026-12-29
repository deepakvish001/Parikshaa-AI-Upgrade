import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
WORDS = ["na", "nil", "-", "n/a", "nahi", "none", "not known"]
def one():
    d = rng.randint(1, 40)
    return rng.choice([f"KVM/{d:04d}", f"KVM/{d:04d}", f"KVM/{d:04d}", f"KVM/{d:04d}", f"kvm/{d:04d}", f"KVM-{d:04d}", f"KVM/{d}", f"KVM {d:04d}", d, d, str(d), f"{d:04d}", f"\u0915\u0935/{d}", "Lobsang", f"KVM/{d:04d}/26", "\u0967\u0968"])
print(t)
for _ in range(t):
    size = rng.randint(n // 2, n)
    words = rng.sample(WORDS, rng.randint(0, 5))
    hole = {"mix": 0.15, "holes": 0.6, "limit": 0.0, "zero": 0.2}[kind]
    cells = []
    if kind == "limit":
        size = rng.choice([x for x in (4, 5, 10, 20, 50, 100) if x <= n])
        k = rng.randint(1, size)
        cells = [f"KVM/{rng.randint(1, 99):04d}" for _ in range(size - k)] + [f"KVM/{rng.randint(1, 9)}" for _ in range(k)]
        rng.shuffle(cells)
        rare = k * 100 // size + rng.choice([0, 0, 1])
        cells += [None] * rng.choice([0, 0, 3])
    else:
        rare = rng.choice([0, 5, 10, 20, 34, 50, 100])
        for _ in range(size):
            if rng.random() < hole:
                w = rng.choice(WORDS)
                cells.append(rng.choice([None, "", " ", "   ", w, w.upper(), w.title()]))
            elif kind == "zero" and rng.random() < 0.4:
                cells.append(rng.choice([0, 0, "0", "00"]))
            else:
                v = one()
                if isinstance(v, str) and rng.random() < 0.15:
                    v = rng.choice([" ", "", "  "]) + v + rng.choice([" ", ""])
                cells.append(v)
    print(json.dumps({"cells": cells, "first_row": rng.randint(2, 9), "empty_words": words, "rare": min(100, rare)}))
