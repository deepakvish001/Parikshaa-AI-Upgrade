import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
LIMIT = 10**15


def small(budget, depth):
    parts, drives = [], 0
    for _ in range(rng.randint(1, 4)):
        roll = rng.random()
        if roll < 0.35 and depth < 3 and budget - drives > 4:
            k = rng.randint(2, 9)
            if kind == "digits" and depth == 0:
                k = rng.randint(10, 23)
            body, m = small((budget - drives) // k, depth + 1)
            parts.append("%d(%s)" % (k, body))
            drives += k * m
        elif roll < 0.7 and drives < budget:
            parts.append("F")
            drives += 1
        else:
            parts.append(rng.choice("LR"))
    return "".join(parts), drives


if kind in ("small", "digits"):
    while True:
        program, total = small(n, 0)
        if total > 0 or rng.random() < 0.05:
            break
    q = rng.randint(3, 12)
elif kind == "deep":
    program, total = "F", 1
    while 2 * total + 2 <= LIMIT:
        a, b = rng.choice(["R", "L", "", "RR"]), rng.choice(["F", "R", "L"])
        inner = a + program + b
        total = total + (b == "F")
        program = "2(" + inner + ")"
        total *= 2
        if len(program) > n:
            break
    q = 10000
elif kind == "spin":
    depth = (n - 40) // 14
    program = "999999999(" * depth + "R" + ")" * depth + "1000000000(F)" + "F5(FFR)"
    total = 10**9 + 1 + 10
    q = 2000
elif kind == "line":
    program = rng.choice(["", "R", "L", "RR"]) + "999999999(1000000(F))" + "L7(F)"
    total = 999999999 * 10**6 + 7
    q = 1000
else:
    parts, total, length = [], 0, 0
    while True:
        if kind == "flat":
            k = rng.randint(2, 6)
            body = "".join(rng.choice("FFLR") for _ in range(rng.randint(1, 6)))
            piece = "%d(%s)" % (k, body)
            m = k * body.count("F")
        else:
            body = "".join(rng.choice("FFLR") for _ in range(rng.randint(2, 7)))
            m = body.count("F")
            for _ in range(rng.randint(1, 4)):
                k = rng.choice([rng.randint(2, 9), rng.randint(2, 2000)])
                if m * k > LIMIT // 2000:
                    break
                body = "%d(%s)%s" % (k, body, rng.choice(["", "R", "L", "F"]))
                m = m * k + body.endswith("F")
            piece = body
        if length + len(piece) > n or total + m > LIMIT:
            break
        parts.append(piece)
        length += len(piece)
        total += m
    program = "".join(parts) or "F"
    total = max(total, 1) if parts else 1
    q = 10000 if n > 1000 else 40
times = []
for i in range(q):
    times.append(rng.choice([0, total, rng.randint(0, total), rng.randint(0, total), rng.randint(0, total)]))
print(program)
print(q)
for t in times:
    print(t)
