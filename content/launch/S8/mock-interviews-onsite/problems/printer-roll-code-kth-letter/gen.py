import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size = A[1], A[2]
letters = "abcdefg"
if kind == 0:
    def make(depth, budget):
        out = []
        for _ in range(rng.randint(1, budget)):
            if depth < 3 and rng.random() < 0.35:
                out.append(str(rng.randint(2, 4)) + "[" + make(depth + 1, budget) + "]")
            else:
                out.append(rng.choice(letters))
        return "".join(out)
    print(make(0, size))
    print(rng.randint(1, 60))
elif kind == 1:
    parts = []
    total = 0
    while total < size - 20:
        p = "%d[%s%d[%s]]" % (rng.randint(2, 9), rng.choice(letters), rng.randint(2, 9), rng.choice(letters))
        parts.append(p)
        total += len(p)
    print("".join(parts))
    print(rng.randint(1, 10**6))
else:
    print("".join("9[" + rng.choice(letters) for _ in range(size)) + "z" + "]" * size)
    print(rng.randint(10**17, 10**18))
