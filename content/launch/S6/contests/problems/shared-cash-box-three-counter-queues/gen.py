import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, total, kind, top = A[1], A[2], A[3], A[4]
sizes = [1] * k
for _ in range(total - k):
    sizes[rng.randrange(k)] += 1

def order():
    return (rng.randint(0, top), rng.randint(0, top))

queues = []
for i, t in enumerate(sizes):
    if kind == "random":
        q = [order() for _ in range(t)]
    elif kind == "hidden":
        # small losses in front of large gains
        q = []
        for j in range(t):
            if j % 2 == 0:
                c = rng.randint(1, max(1, top // 3))
                q.append((c, rng.randint(0, c - 1)))
            else:
                c = rng.randint(0, max(1, top // 4))
                q.append((c, rng.randint(c + top // 3, top)))
    elif kind == "losing":
        q = []
        for _ in range(t):
            c = rng.randint(1, top)
            q.append((c, rng.randint(0, c)))
    elif kind == "gaining":
        q = []
        for _ in range(t):
            c = rng.randint(0, top)
            q.append((c, rng.randint(c, top)))
    elif kind == "big":
        q = [(rng.randint(top - 5, top), rng.randint(0, 5)) for _ in range(t)]
    elif kind == "falling":
        # every later order glues with the ones before it
        q = [(min(top, j), 0) if j < t - 1 else (0, top) for j in range(t)]
    elif kind == "equal":
        a = order()
        q = [a] * t
    queues.append(q)
print(k)
for q in queues:
    print(len(q), " ".join(f"{c} {r}" for c, r in q))
