import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed kind size. kind 0: small random; 1: many nested pairs; 2: one very deep nest;
# 3: k at the end of a copy; 4: k at the end of a huge banner (size 1: one past it);
# 5: many short groups, k at the end.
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
elif kind == 3:
    # k is an exact multiple of the body, so it is the last letter of a copy
    print("9[" * size + "ab" + "]" * size + "c")
    print(2 * rng.randint(10**5, min(9**size, 10**18 // 2)))
elif kind == 4:
    # k is the last printed letter (size 0) or one past it (size 1) of a huge banner
    d = [rng.randint(5, 9) for _ in range(17)]
    total = 2
    for x in reversed(d):
        total = x * total
    total += 1
    while total > 10**18:
        total = (total - 1) // d.pop(0) + 1
    print("".join("%d[" % x for x in d) + "gh" + "]" * len(d) + "f")
    print(total + size)
elif kind == 5:
    # many short groups side by side, k at the end
    parts = ["%d[%s]" % (rng.randint(2, 9), rng.choice(letters)) for _ in range(size)]
    print("".join(parts))
    print(sum(int(p[0]) for p in parts))
else:
    print("".join("9[" + rng.choice(letters) for _ in range(size)) + "z" + "]" * size)
    print(rng.randint(10**17, 10**18))
