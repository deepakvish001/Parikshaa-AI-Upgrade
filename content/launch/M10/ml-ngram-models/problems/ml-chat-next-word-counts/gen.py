import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, V0, n0, longest, q0, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    V = V0 if full else rng.randint(1, V0)
    n = n0 if full else rng.randint(1, n0)
    q = q0
    chats = []
    for _ in range(n):
        m = rng.randint(0, longest)
        if kind == "empty" and rng.random() < 0.6:
            m = 0
        if kind == "few":
            chats.append([min(rng.randint(0, V - 1), rng.randint(0, V - 1)) for _ in range(m)])
        elif full:
            chats.append([int(V * rng.random() ** 3) for _ in range(m)])
        else:
            chats.append([rng.randint(0, V - 1) for _ in range(m)])
    out.append("%d %d %d" % (V, n, q))
    for c in chats:
        out.append(" ".join(map(str, [len(c)] + c)))
    asks = [(V, V + 1), (V + 1, V)]
    while len(asks) < q:
        if rng.random() < 0.6:
            c = [V] + rng.choice(chats) + [V + 1]
            i = rng.randint(0, len(c) - 2)
            asks.append((c[i], c[i + 1]))
        else:
            asks.append((rng.randint(0, V + 1), rng.randint(0, V + 1)))
    for a, b in asks[:q]:
        out.append("%d %d" % (a, b))
print("\n".join(out))
