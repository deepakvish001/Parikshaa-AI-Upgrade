import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]


def number(top):
    if kind == "small":
        return "%d" % rng.randint(-3, 3)
    return "%.*f" % (rng.randint(0, 3), rng.uniform(-top, top))


out = [str(t)]
for _ in range(t):
    a = n if kind == "full" else rng.randint(1, n)
    b = m if kind == "full" else rng.randint(1, m)
    top = rng.choice([5, 50, 1000])
    out += ["%d %d" % (a, b), " ".join(number(top) for _ in range(a)), " ".join("0" if kind == "clean" else number(top) for _ in range(a))]
    for _ in range(b):
        i = rng.randrange(a)
        j = i if kind == "twice" and rng.random() < 0.7 else rng.randrange(a)
        out.append("%s %d %d %s" % (rng.choice(["add", "mul"]), i, j, number(top)))
print("\n".join(out))
