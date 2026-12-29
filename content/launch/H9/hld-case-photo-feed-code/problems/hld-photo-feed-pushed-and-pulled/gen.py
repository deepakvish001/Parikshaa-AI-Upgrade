import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, limit, people, makers, kind = A[0], A[1], A[2], A[3], A[4], A[5]
P = [f"p{i}" for i in range(1, people + 1)]
M = [f"m{i}" for i in range(1, makers + 1)]
out, pid, ids, last = [], 0, [], {}
def busy():
    return M[0] if rng.random() < 0.4 else rng.choice(M)
if kind == "big":
    for p in P:
        for m in M:
            if rng.random() < 0.7:
                out.append(f"follow {p} {m}")
while len(out) < n:
    r = rng.random()
    if r < (0.18 if kind != "big" else 0.04):
        out.append(f"follow {rng.choice(P)} {busy()}")
    elif r < (0.28 if kind != "big" else 0.08):
        out.append(f"unfollow {rng.choice(P)} {busy()}")
    elif r < 0.55:
        pid += rng.choice([1, 1, 2, 3])
        ids.append(pid)
        out.append(f"post {busy()} {pid}")
    elif r < (0.65 if kind != "wipe" else 0.75) and ids:
        x = rng.choice(ids[-8:]) if rng.random() < 0.85 else rng.randint(1, pid + 3)
        out.append(f"delete {x}")
    else:
        p = rng.choice(P)
        size = rng.choice([1, 2, 3, 5]) if n < 500 else rng.choice([3, 10, 50])
        before = 0 if not ids or rng.random() < 0.45 else rng.choice(ids[-12:] if n < 500 else ids)
        out.append(f"page {p} {before} {size}")
print(len(out) + 1)
print(limit)
print("\n".join(out))
