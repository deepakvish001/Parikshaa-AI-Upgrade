import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, kind = A
out = [str(t)]
for _ in range(t):
    k = m if kind in ("full", "chain") else rng.randint(1, m)
    if kind == "chain":
        T = [int(10 ** (9 * i / max(1, k - 1))) for i in range(k)]
        rng.shuffle(T)
    elif kind == "equal":
        T = [rng.randint(1, 50)] * k
    else:
        top = 10 ** rng.randint(1, 9) if kind in ("full", "mix") else 30
        T = [max(1, int(top * rng.random() ** 3)) for _ in range(k)]
    E = rng.choice([1, 1, 2, 3, 100]) if kind != "chain" else 1
    tau = rng.choice(["0.1", "0.5", "1", "1.5", "2", "3.3", "10"] if kind != "chain" else ["1.5", "2", "3.3", "10"])
    total = E * sum(T)
    pick = rng.random()
    if kind == "impossible" and pick < 0.5:
        B = total + rng.randint(1, 3)
    elif pick < 0.12:
        B = total
    elif kind == "chain":
        B = max(1, int(total * rng.choice([0.3, 0.6, 0.9, 0.99])))
    else:
        B = max(1, int(total * rng.random() ** 2))
    B = min(B, 10 ** 13)
    out.append("%d %d %d %s" % (k, B, E, tau))
    out.append(" ".join(map(str, T)))
print("\n".join(out))
