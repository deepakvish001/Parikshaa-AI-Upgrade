# Generator for gray-code-seat-order. stdin: seed n q mode
# modes:
#   rand  - each query is pos or find with a uniform value below 2^n
#   find  - only find queries, uniform values
#   pos   - only pos queries, uniform values
#   ends  - values near 0, near 2^n - 1 and powers of 2 (and their neighbours)
#   high  - find queries whose code has many high bits set (more than 31 bits matter)
#   walk  - pos i and find of the code at i for a run of consecutive seats i, i + 1, ...
#   tight - find queries with a code whose seat is close to 2^n - 1 (the longest walk)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, mode = int(args[0]), int(args[1]), int(args[2]), args[3]
rng = random.Random(seed)
M = (1 << n) - 1


def g(i):
    return i ^ (i >> 1)


def near():
    c = rng.choice(["lo", "hi", "pow"])
    if c == "lo":
        return rng.randint(0, min(M, 3))
    if c == "hi":
        return M - rng.randint(0, min(M, 3))
    b = rng.randint(0, n - 1)
    return max(0, min(M, (1 << b) + rng.randint(-1, 1)))


qs = []
if mode == "walk":
    start = rng.randint(0, M)
    for t in range(q):
        i = (start + t // 2) & M
        qs.append(("pos", i) if t % 2 == 0 else ("find", g(i)))
else:
    for _ in range(q):
        if mode == "rand":
            qs.append((rng.choice(["pos", "find"]), rng.randint(0, M)))
        elif mode == "find":
            qs.append(("find", rng.randint(0, M)))
        elif mode == "pos":
            qs.append(("pos", rng.randint(0, M)))
        elif mode == "ends":
            qs.append((rng.choice(["pos", "find"]), near()))
        elif mode == "high":
            v = M
            for _ in range(rng.randint(0, 6)):
                v &= ~(1 << rng.randint(0, n - 1))
            qs.append(("find", v))
        elif mode == "tight":
            qs.append(("find", g(M - rng.randint(0, min(M, 1000)))))
        else:
            raise SystemExit("unknown mode " + mode)
lines = [f"{n} {q}"] + [f"{a} {b}" for a, b in qs]
sys.stdout.write("\n".join(lines) + "\n")
