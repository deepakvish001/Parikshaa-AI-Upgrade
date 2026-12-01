# Args: seed t n m maxv [mode]. Prints one test file with t schools.
# n = 0 picks a random n in 1..7, m = 0 a random m in 1..7. Sizes and range ends are in 1..maxv.
# Modes: random (default),
#        narrow (wide ranges that start early mixed with narrow ranges: giving a pair to the runner
#                who starts first, or serving runners by their smallest size, both fail),
#        ends (many sizes equal to the upper end of some range: the end is allowed),
#        dup (few different values: many equal sizes and equal ranges).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, m0, maxv = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 7)
    m = m0 if m0 > 0 else rng.randint(1, 7)
    rs = []
    if mode == "narrow":
        for _ in range(n):
            if rng.random() < 0.4:
                lo = rng.randint(1, max(1, maxv // 4))
                rs.append((lo, rng.randint(max(lo, maxv // 2), maxv)))
            else:
                lo = rng.randint(1, maxv)
                rs.append((lo, min(maxv, lo + rng.randint(0, max(0, maxv // 20)))))
        sizes = [rng.randint(1, maxv) for _ in range(m)]
    elif mode == "ends":
        for _ in range(n):
            lo = rng.randint(1, maxv)
            rs.append((lo, rng.randint(lo, min(maxv, lo + max(1, maxv // 10)))))
        sizes = [rng.choice(rs)[1] if rng.random() < 0.7 else rng.randint(1, maxv) for _ in range(m)]
    elif mode == "dup":
        vals = sorted(rng.randint(1, maxv) for _ in range(3))
        for _ in range(n):
            a, b = sorted((rng.choice(vals), rng.choice(vals)))
            rs.append((a, b))
        sizes = [rng.choice(vals) for _ in range(m)]
    else:
        for _ in range(n):
            lo = rng.randint(1, maxv)
            rs.append((lo, rng.randint(lo, min(maxv, lo + max(1, maxv // 3)))))
        sizes = [rng.randint(1, maxv) for _ in range(m)]
    rng.shuffle(rs)
    rng.shuffle(sizes)
    lines.append(f"{n} {m}")
    for lo, hi in rs:
        lines.append(f"{lo} {hi}")
    lines.append(" ".join(map(str, sizes)))
print("\n".join(lines))
