import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = n if kind == "full" else rng.randint(1, n)
    b = m if kind == "full" else rng.randint(1, m)
    top = 1000 if kind == "full" else rng.choice([1, 3, 12])
    w = [rng.randint(0, top) for _ in range(a)]
    if kind == "zero":
        w = [x if rng.random() < 0.4 else 0 for x in w]
    if sum(w) == 0:
        w[rng.randrange(a)] = rng.randint(1, 5)
    if kind != "mix":
        p = 1
        while p < sum(w):
            p *= 2
        rest = p - sum(w)
        if kind == "full":
            w = [x + rest // a for x in w]
            rest = p - sum(w)
        w[rng.randrange(a)] += rest
    total = sum(w)
    starts, run = [], 0
    for x in w:
        starts.append(run)
        run += x
    known = set(starts)
    power = total & (total - 1) == 0
    days = []
    for _ in range(b):
        k = rng.randrange(4096)
        if power and rng.random() < 0.5:
            s = rng.choice(starts)
            if s < total and s * 4096 % total == 0:
                k = s * 4096 // total
        if not power and k * total % 4096 == 0 and k * total // 4096 in known:
            k = 0
        days.append(str(k / 4096))
    out += ["%d %d" % (a, b), " ".join(map(str, w)), " ".join(days)]
print("\n".join(out))
