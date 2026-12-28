import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
names = ["identity", "diagonal", "upper", "lower", "none", "stray", "ones"]
for c in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    name = names[c % 7] if kind in ("mix", "full") else rng.choice(names[2:]) if kind == "corner" else rng.choice(names[:4])
    noisy = kind == "noise" or rng.random() < 0.3
    side = rng.choice([0, 1])
    rows = []
    for i in range(m):
        row = []
        for j in range(m):
            if i == j:
                if name in ("identity", "ones"):
                    v = "0.9999999999999" if noisy and rng.random() < 0.3 else "1"
                elif m > 12:
                    v = rng.choice(["0.5", "2", "-1", "1", "1.25", "0.8", "-1"])
                else:
                    v = rng.choice(["3", "-2", "0.5", "1", "4", "-1.5", "2.25"] + (["0"] if rng.random() < 0.2 else []))
            else:
                below = i > j
                real = name == "none" or (name in ("upper", "stray", "ones") and below == bool(side) and name != "upper") or (name == "upper" and not below) or (name == "lower" and below)
                if real and rng.random() < 0.8:
                    v = rng.choice(["1", "-3", "2.5", "0.001", "7", "-0.02"])
                else:
                    v = rng.choice(["1e-13", "-4e-14", "0"]) if noisy else "0"
            row.append(v)
        rows.append(row)
    if name == "stray" and m > 1:
        i = rng.randrange(m - 1)
        a, b = (i, m - 1) if side else (m - 1, i)
        rows[a][b] = "0.001"
    out += [str(m)] + [" ".join(r) for r in rows]
print("\n".join(out))
