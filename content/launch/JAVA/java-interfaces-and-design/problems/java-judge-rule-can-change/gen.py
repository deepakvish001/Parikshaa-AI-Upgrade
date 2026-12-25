import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind, most = A[1], A[2], A[3]
lines = ["use drop" if kind == "ties" else "use top" if kind == "negative" else "use sum"]
while len(lines) < q - 1:
    if rng.randint(1, 3) == 1:
        name = "drop" if kind == "ties" else "top" if kind == "negative" else rng.choice(["sum", "drop", "top"])
        lines.append("use " + name)
    else:
        k = 10 if kind == "big" else 1 if kind == "single" else rng.randint(1, most)
        lo, hi = -1000, 1000
        if kind == "ties":
            lo, hi = 1, 2
        elif kind == "negative":
            lo, hi = -9, -1
        elif kind == "big":
            lo = 900
        elif kind == "small":
            lo, hi = -3, 3
        lines.append("team %d %s" % (k, " ".join(str(rng.randint(lo, hi)) for _ in range(k))))
k = rng.randint(1, most)
lines.append("team %d %s" % (k, " ".join(str(rng.randint(-5, 5)) for _ in range(k))))
print(len(lines))
print(*lines, sep="\n")
