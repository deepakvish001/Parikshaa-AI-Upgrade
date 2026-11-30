# Args: seed tlo thi nlo nhi mode. Prints T (tlo..thi), then for each class a line "n p" and a line
# with n marks. n is in nlo..nhi, cut down so that the sum of n stays at most 200000; p is in 0..100.
# mode 0: marks anywhere in 0..100. mode 1: marks close to p (p - 2 .. p + 2), many exactly p.
# mode 2: p = 0 or p = 100, marks anywhere.
import random
import sys

args = sys.stdin.readline().split()
seed, tlo, thi, nlo, nhi, mode = (int(x) for x in args[:6])
rng = random.Random(seed)
t = rng.randint(tlo, thi)
budget = 200000
lines = [str(t)]
for i in range(t):
    n = min(rng.randint(nlo, nhi), budget - (t - i - 1))
    budget -= n
    if mode == 2:
        p = rng.choice([0, 100])
    else:
        p = rng.randint(0, 100)
    marks = []
    for _ in range(n):
        if mode == 1:
            m = min(100, max(0, p + rng.randint(-2, 2)))
        else:
            m = rng.randint(0, 100)
        marks.append(str(m))
    lines.append(f"{n} {p}")
    lines.append(" ".join(marks))
print("\n".join(lines))
