import random
import sys

# Args: seed n S top loss [kind]. kind all: everything must be deleted; short: one MB
# too many; twice: cache plus size would pay off; ratio: cheap-per-MB apps overshoot;
# cache: only clearing many caches is cheap.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, S, top, loss = A[1], A[2], A[3], A[4]
kind = A[5] if len(A) > 5 else ""
if kind:
    rows = []
    for i in range(n):
        if kind in ("all", "short"):
            s = S // n
            rows.append((rng.randint(1, s - 1), rng.randint(loss // 2, loss), s, loss))
        elif kind == "twice":
            s = rng.randint(top // 2, top)
            u = rng.randint(1, loss)
            rows.append((s - 1, u, s, u + rng.randint(0, 3)))
        elif kind == "ratio":
            if i < n - 1:
                s = rng.randint(top // 2, top)
                rows.append((1, loss, s, s))
            else:
                rows.append((1, loss, S, S + 1))
        else:  # cache
            s = rng.randint(top // 2, top)
            rows.append((rng.randint(s // 2, s - 1), rng.randint(1, 20), s, loss))
    if kind == "short":
        S = sum(r[2] for r in rows) + 1
    rng.shuffle(rows)
    print(n, S)
    for row in rows:
        print(*row)
    sys.exit()
print(n, S)
for _ in range(n):
    s = rng.randint(2, top)
    c = rng.randint(1, s - 1)
    u = rng.randint(0, loss)
    v = rng.randint(0, loss)
    print(c, u, s, v)
