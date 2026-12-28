import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, most, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
f = lambda lo, hi, m: " ".join("%.2f" % rng.uniform(lo, hi) for _ in range(m))
for _ in range(t):
    full = kind == "full"
    d, h = (8, 8) if full else (rng.randint(1, 5), rng.randint(1, 5))
    events = k if full else rng.randint(1, k)
    out.append("%d %d %d %.2f" % (d, h, events, rng.uniform(0.05, 0.9)))
    out += [f(-3, 3, h) for _ in range(d)]
    out.append(f(-5, 5, h))
    out.append(f(-10, 10, 1))
    shift = rng.uniform(-4, 4)
    same = f(-5, 5, d)
    for e in range(events):
        letter = "L" if rng.random() < 0.5 else "S"
        if kind == "alone" and letter == "S":
            n = 1
        else:
            n = most if full else rng.randint(1, most)
        if kind == "company":
            letter = "L" if e == 0 else "S"
        if kind == "drift":
            letter = "S" if e % 3 else "L"
        if full and e == events - 1:
            letter = "S"
        out.append("%s %d" % (letter, n))
        rows = [f(shift - 5, shift + 5, d) for _ in range(n)]
        if kind == "company" and letter == "S":
            rows[rng.randrange(n)] = same
        out += rows
print("\n".join(out))
