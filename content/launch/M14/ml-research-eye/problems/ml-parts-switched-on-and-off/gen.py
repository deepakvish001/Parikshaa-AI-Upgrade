import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    n = k if kind in ("full", "ends") else rng.randint(1, k)
    size = 2 ** n
    if kind == "tiny":
        score = [rng.randint(0, 3) for _ in range(size)]
    elif kind in ("add", "ends"):
        push = [rng.randint(0, 5000) for _ in range(n)]
        score = [10000 + sum(p for j, p in enumerate(push) if c >> j & 1) for c in range(size)]
        if kind == "ends":
            for c in range(1, size - 1):
                if rng.random() < 0.3:
                    score[c] = max(0, score[c] - rng.randint(0, 9000))
    elif kind == "clash":
        push = [rng.randint(-300, 900) for _ in range(n)]
        pair = [[rng.randint(-500, 300) for _ in range(n)] for _ in range(n)]
        score = []
        for c in range(size):
            on = [j for j in range(n) if c >> j & 1]
            score.append(40000 + sum(push[j] for j in on) + sum(pair[i][j] for i in on for j in on if i < j))
    else:
        score = [rng.randint(0, 100000) for _ in range(size)]
    order = list(range(size))
    rng.shuffle(order)
    out.append(str(n))
    for c in order:
        out.append("%s %d" % ("".join("1" if c >> j & 1 else "0" for j in range(n)), score[c]))
print("\n".join(out))
