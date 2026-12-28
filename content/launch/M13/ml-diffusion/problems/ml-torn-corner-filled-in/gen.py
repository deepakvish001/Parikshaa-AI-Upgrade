import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, days, b, d, room, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    while True:
        T = days if full else rng.randint(1, days)
        J = rng.randint(1, max(1, T // 3)) if full or kind == "many" else rng.randint(1, T)
        R = rng.randint(1, 20) if full else rng.randint(2, 6) if kind == "many" else rng.randint(1, 4)
        B, D = (b, d) if full else (rng.randint(1, b), rng.randint(1, d))
        M = 1 + T + max(0, T // J - 1) * (R - 1) * (J + 1)
        if M * B * D <= room:
            break
    top = rng.uniform(0.02, 0.05) if full else rng.uniform(0.1, 0.5)
    beta = sorted(round(rng.uniform(0.0001, top), 4) for _ in range(T))
    if kind == "mixed":
        rng.shuffle(beta)
    known = [0 if rng.random() < 0.4 else 1 for _ in range(D)]
    if kind == "whole":
        known = [rng.randint(0, 1)] * D
    out.append("%d %d %d %d %d %d" % (T, J, R, B, D, M))
    out.append(" ".join("%.4f" % max(v, 0.0001) for v in beta))
    out.append(" ".join("%.2f" % (rng.uniform(-3, 3) if k else 9) for k in known))
    out.append(" ".join(map(str, known)))
    for i in range(D):
        out.append(" ".join("%.3f" % ((rng.uniform(0.4, 0.9) if i == j else 0) + rng.uniform(-0.4, 0.4) / D) for j in range(D)))
    out.append(" ".join("%.2f" % rng.uniform(-1, 1) for _ in range(D)))
    for _ in range(M):
        out.append(" ".join("%.2f" % rng.gauss(0, 1) for _ in range(B * D)))
print("\n".join(out))
