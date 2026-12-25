import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
cases = []


def grow(n, pick="any", turned=False):
    # start with a square and replace a left turn by left, left, right again and again
    s = list("LLLL")
    while len(s) + 2 <= n:
        ls = None
        while ls is None:
            i = len(s) - 1 if pick == "end" else 0 if pick == "start" else rng.randrange(len(s))
            if s[i] != "L":
                i = s.index("L", i) if "L" in s[i:] else s.index("L")
            ls = i
        s[ls:ls + 1] = ["L", "L", "R"]
    k = rng.randrange(len(s))
    s = s[k:] + s[:k]
    w = "".join(s)
    if turned:
        w = w.translate(str.maketrans("LR", "RL"))
    return w


def noise(n):
    return "".join(rng.choice("LR") for _ in range(n))


if kind == "tiny":
    for _ in range(A[2]):
        n = rng.choice([4, 6, 8, 8, 10])
        cases.append(grow(n, turned=rng.random() < 0.5))
elif kind == "tiny_noise":
    for _ in range(A[2]):
        cases.append(noise(rng.randint(1, 8)))
elif kind == "tiny_near":
    for _ in range(A[2]):
        n = rng.choice([6, 8])
        s = list(grow(n, turned=rng.random() < 0.5))
        rng.shuffle(s)
        cases.append("".join(s))
elif kind == "tiny_all":
    cases = [format(v, "0%db" % A[2]).replace("0", "L").replace("1", "R") for v in range(2 ** A[2])]
elif kind == "many":
    total = 0
    while len(cases) < 1000:
        n = 2 * rng.randint(2, 30)
        if total + n > 30000:
            break
        total += n
        s = grow(n, turned=rng.random() < 0.5)
        if rng.random() < 0.2:
            s = noise(n)
        cases.append(s)
elif kind == "grown":
    cases.append(grow(A[2], turned=A[3] == 1))
elif kind == "shuffled":
    s = list(grow(A[2], turned=A[3] == 1))
    rng.shuffle(s)
    cases.append("".join(s))
elif kind == "spiral":
    m = (A[2] - 4) // 2
    s = "L" * (m // 2 + 4) + "R" * (m // 2)
    s = "L" * (m // 2) + "LL" + "R" * (m // 2) + "LL"
    if A[3] == 1:
        s = s.translate(str.maketrans("LR", "RL"))
    cases.append(s)
elif kind == "comb":
    m = (A[2] - 4) // 4
    s = "LL" + "LRRL" * m + "LL"
    if A[3] == 1:
        s = s.translate(str.maketrans("LR", "RL"))
    cases.append(s)
elif kind == "stairs":
    m = (A[2] - 4) // 2
    s = "L" + "LR" * m + "LLL"
    if A[3] == 1:
        s = s.translate(str.maketrans("LR", "RL"))
    cases.append(s)
elif kind == "turns":
    cases.append("L" * A[2])
print(len(cases))
for s in cases:
    print(s)
