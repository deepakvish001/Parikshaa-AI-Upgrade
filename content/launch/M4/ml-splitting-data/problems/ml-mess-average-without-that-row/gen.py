import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, groups, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "pairs", "one") else rng.randint(1, n)
    names = [rng.randint(0, 10 ** 9) if kind != "near" else i for i in range(groups)]
    if kind == "pairs":
        names = rng.sample(range(10 ** 9), m // 2 + 1)
        mess = [names[i // 2] for i in range(m)]
        rng.shuffle(mess)
    elif kind == "lone":
        mess = rng.sample(range(10 ** 9), m)
        if m > 2:
            mess[0] = mess[-1]
    elif kind == "one":
        mess = [names[0]] * m
    else:
        mess = [rng.choice(names) for _ in range(m)]
    top = 1000 if kind in ("full", "pairs", "one", "lone") else rng.choice([3, 50, 1000])
    if kind == "equal":
        rice = [rng.randint(1, 9)] * m
    else:
        rice = [rng.randint(0, top) for _ in range(m)]
    out += ["%d %d" % (m, rng.randint(0, top)), " ".join(map(str, mess)), " ".join(map(str, rice))]
print("\n".join(out))
