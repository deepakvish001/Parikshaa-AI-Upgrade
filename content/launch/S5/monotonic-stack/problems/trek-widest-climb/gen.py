# Args: seed t n maxa [mode]. Prints one test: t treks, each with n checkpoints (1 <= a <= maxa).
# mode: random (default), dec (strictly falling: answer 0), equal (all the same: answer n - 1), few (values 1..3),
#       inc (rising), late (falling, then one high point at the very end), early (a low first point, then high ones),
#       mixed (random lengths 1..n), saw (falling teeth),
#       lowlast (random, but the lowest point is next to the end: the best start is not the lowest one).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, maxa = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def one(m):
    if mode == "dec":
        top = maxa
        a = [top - i * max(1, (maxa - 1) // max(1, m)) for i in range(m)]
        return [max(1, x) for x in a] if m <= maxa else sorted(rng.sample(range(1, maxa + 1), m), reverse=True)
    if mode == "equal":
        return [rng.randint(1, maxa)] * m
    if mode == "few":
        return [rng.randint(1, min(3, maxa)) for _ in range(m)]
    if mode == "inc":
        return sorted(rng.randint(1, maxa) for _ in range(m))
    if mode == "late":
        a = sorted(rng.sample(range(2, maxa + 1), m - 1), reverse=True) if m > 1 else []
        return a + [rng.randint(1, maxa)]
    if mode == "early":
        a = [rng.randint(1, maxa) for _ in range(m)]
        a[0] = 1
        return a
    if mode == "lowlast":
        a = [rng.randint(min(2, maxa), maxa) for _ in range(m)]
        a[max(0, m - 2)] = 1
        return a
    if mode == "saw":
        a = []
        while len(a) < m:
            top = rng.randint(maxa // 2, maxa)
            a += [max(1, top - j * rng.randint(1, 5)) for j in range(rng.randint(1, 8))]
        return a[:m]
    return [rng.randint(1, maxa) for _ in range(m)]


lines = [str(t)]
for _ in range(t):
    m = rng.randint(1, n) if mode == "mixed" else n
    a = one(m)
    lines.append(str(len(a)))
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
