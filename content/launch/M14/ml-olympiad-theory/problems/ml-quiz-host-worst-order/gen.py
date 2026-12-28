import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


seed, t, n0, r0, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind.startswith("full")
    n = n0 if full else rng.randint(1, n0)
    r = r0 if full else rng.randint(1, r0)
    way = kind[4:] if full else kind
    if way == "mix":
        way = rng.choice(["any", "steps", "few", "tree"])
    top = rng.choice([1, 3, 10, 1000]) if not full else 1000
    price = [rng.randint(1, top) for _ in range(n)]
    if way == "any":
        rows = [[rng.randint(0, 1) for _ in range(n)] for _ in range(r)]
    elif way == "steps":
        seat = perm(n)
        low = min(seat)
        rows = []
        for _ in range(r):
            cut, end = rng.randint(0, n), rng.randint(0, n) if rng.random() < 0.3 else n
            rows.append([1 if cut <= s - low < end else 0 for s in seat])
    elif way == "few":
        rows = [[1 if rng.random() < 1.6 / n else 0 for _ in range(n)] for _ in range(r)]
    else:
        # many rules on one side of a question, but the dear questions on the other side
        rows = []
        cut = (n + 1) // 2
        for _ in range(r):
            if rng.random() < 0.3:
                rows.append([1] + [0] * (cut - 1) + [rng.randint(0, 1) for _ in range(n - cut)])
            else:
                rows.append([0] + [rng.randint(0, 1) for _ in range(cut - 1)] + [0] * (n - cut))
        price = [rng.randint(1, 9) if x < cut else rng.randint(5, 30) for x in range(n)]
    out += ["%d %d" % (r, n), " ".join(map(str, price))] + [" ".join(map(str, row)) for row in rows]
print("\n".join(out))
