import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, hh, nn, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]


def share(weights):
    total = sum(weights)
    got = [int(1000 * w / total) for w in weights]
    got[max(range(len(got)), key=lambda j: weights[j])] += 1000 - sum(got)
    return got


for _ in range(t):
    full = kind == "full"
    h = hh if full else rng.randint(1, hh)
    n = nn if full else rng.randint(3, nn)
    out.append("%d %d" % (h, n))
    for _ in range(h):
        habit = rng.choice(["previous", "itself", "first", "none", "few"])
        if kind == "half":
            habit = rng.choice(["previous", "itself", "first"])
        level = rng.choice([0.4, 0.48, 0.52, 0.6, 0.95])
        few = rng.randint(1, max(1, n // 2))
        for i in range(n):
            spot = {"previous": max(0, i - 1), "itself": i, "first": 0}.get(habit)
            if kind == "early" and i < 2:
                spot = rng.randrange(n)
                row = [0] * n
                row[spot] = 1000
            elif kind == "half":
                other = [j for j in range(n) if j != spot]
                row = [0] * n
                row[spot] = 500
                for z in range(500):
                    row[other[z % (len(other) if seed % 2 else 1)]] += 1
            elif spot is not None:
                row = share([level * n if j == spot else rng.random() * 2 * (1 - level) for j in range(n)])
            elif habit == "none":
                row = share([rng.uniform(0.2, 1) for _ in range(n)])
            else:
                chosen = set(rng.sample(range(n), few))
                row = share([rng.uniform(0.5, 1) if j in chosen else 0 for j in range(n)])
            out.append(" ".join(map(str, row)))
print("\n".join(out))
