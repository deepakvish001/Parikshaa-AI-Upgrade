import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "single", "pairs")
    m = n if big else rng.randint(2, n)
    if kind == "single":
        count = m
    elif kind == "pairs":
        count = m // 2
    elif kind == "full":
        count = m // 6
    else:
        count = rng.randint(2, max(2, m if kind == "tie" else (m + 1) // 2 + 1))
    count = min(count, m)
    names = rng.sample(range(10 ** 9 + 1 if big else 40), count)
    house = names[:]
    while len(house) < m:
        if kind == "tie" or kind == "pairs":
            house.append(names[len(house) % count])
        else:
            house.append(names[min(count - 1, int(count * rng.random() ** 2))])
    rng.shuffle(house)
    p = 0.0 if kind == "clean" else 0.3 if big else rng.choice([0.3, 0.5, 0.8])
    late = [1 if rng.random() < p else 0 for _ in range(m)]
    kk = min(k, count) if big else rng.randint(2, max(2, min(k, count)))
    out += ["%d %d" % (m, kk), " ".join(map(str, house)), " ".join(map(str, late))]
print("\n".join(out))
