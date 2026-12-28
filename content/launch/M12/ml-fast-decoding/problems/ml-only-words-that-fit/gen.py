import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
SIGNS = "{}[]:,\"0123456789abcdefghijklmnopqrstuvwxyz"
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "neg", "slow")
    S = rng.randint(10, 40) if full else rng.randint(1, 6)
    C = rng.randint(15, 40) if full else rng.randint(1, 5)
    V = size if full else rng.randint(1, size)
    T = 3000 if full else rng.randint(1, 12)
    d = 8 if kind == "slow" else 4 if full else rng.randint(1, 3)
    letters = rng.sample(SIGNS, C + 1)
    alphabet, strange = letters[:C], letters[C]
    dead = {"loose": 0.1, "tight": 0.7, "mix": 0.4, "full": 0.3, "neg": 0.2, "slow": 0.01}[kind]
    out += ["%d %d %d %d %d" % (S, C, V, T, d), "".join(alphabet)]
    for _ in range(S):
        out.append(" ".join(str(-1 if rng.random() < dead else rng.randrange(S)) for _ in range(C)))
    out.append(" ".join(str(int(rng.random() < 0.4)) for _ in range(S)))
    pool = alphabet + ([strange] if rng.random() < 0.5 else [])
    out.append(" ".join("".join(rng.choice(pool) for _ in range(rng.choice([5, 6, 7, 8] if kind == "slow" else [1, 1, 2, 3, 8 if full else 4]))) for _ in range(V)))
    top = 1000 if full else rng.choice([1, 2, 9])
    neg = kind == "neg" or (kind == "loose" and rng.random() < 0.5)
    for _ in range(T):
        out.append(" ".join(str(rng.randint(1, top) if neg else rng.randint(-top, top)) for _ in range(d)))
    for j in range(V + 1):
        row = [(-rng.randint(1, top) if neg else rng.randint(-top, top)) for _ in range(d)]
        if full and j == V:
            row = [-1000] * d if neg else [0] * d
        out.append(" ".join(map(str, row)))
print("\n".join(out))
