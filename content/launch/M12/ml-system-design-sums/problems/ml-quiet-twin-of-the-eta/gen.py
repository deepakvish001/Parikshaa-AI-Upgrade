import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, zones, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    deadline = rng.choice([200, 300, 500])
    kinds = ["LOST", "SLOW", "WORSE", "ZONE", "READY"]
    want = rng.choice(kinds) if kind != "lost" else "LOST"
    miss = {"LOST": 0.4}.get(want, 0.04)
    slow = deadline - 50 if want != "SLOW" else deadline // 2
    bad_zone = rng.randrange(zones)
    cols = [[], [], [], [], []]
    for _ in range(m):
        z = rng.randrange(zones)
        tr = rng.randint(300, 3000)
        spread = 60 if kind != "coarse" else 2
        o = tr + rng.randint(-spread, spread)
        w = spread * (2 if want == "WORSE" or (want == "ZONE" and z == bad_zone) else 0.6)
        nw = tr + rng.randint(-int(w), int(w))
        u = rng.random()
        if u < miss / 2:
            nw, ms = -1, -1
        elif u < miss:
            ms = rng.randint(deadline, deadline + 3)
            o = tr + rng.randint(-900, 900) if tr > 900 else o
        else:
            ms = rng.randint(20, deadline - 60)
        for c, v in zip(cols, (z, tr, max(0, min(9999, o)), nw, ms)):
            c.append(v)
    least = rng.choice([1, 2, 3, 5]) if kind != "full" else 20
    lost_max = rng.choice([0, 5, 10, 20, 50]) if kind != "full" else 8
    out.append("%d %d %d %d %d %d" % (m, deadline, lost_max, slow, rng.choice([0, 1, 5, 20]), least))
    out += [" ".join(map(str, c)) for c in cols]
print("\n".join(out))
