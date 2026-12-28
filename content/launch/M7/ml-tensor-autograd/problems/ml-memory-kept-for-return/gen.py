import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, most, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    n = most if kind in ("long", "bushy") else rng.randint(1, most)
    tape, shape = [], []
    side = rng.choice([[1, 2, 3], [2, 3, 5], [1, 4]]) if kind not in ("long", "bushy") else [1, 20, 300]

    def base(s=None):
        s = s or [rng.choice(side) for _ in range(rng.choice([1, 2, 2, 2, 3]))]
        if len(s) == 3:
            s[0] = min(s[0], 5)
        word = "data" if rng.random() < (0.6 if kind == "data" else 0.3) else "leaf"
        tape.append(word + " " + " ".join(map(str, s)))
        shape.append(s)

    def fit(a, b):
        a, b = [1] * (3 - len(a)) + a, [1] * (3 - len(b)) + b
        return all(x == y or 1 in (x, y) for x, y in zip(a, b))

    base()
    while len(tape) < n:
        near = len(tape) if kind == "bushy" or rng.random() < 0.3 else min(3, len(tape))
        a = len(tape) - 1 - rng.randrange(near)
        op = rng.choice(["add", "mul", "mul", "matmul", "matmul", "square", "tanh", "tanh", "exp", "sum", "base"])
        if op == "sum" and rng.random() < 0.7:
            op = "tanh"
        if op == "base":
            base()
            continue
        if op in ("square", "tanh", "exp", "sum"):
            tape.append("%s %d" % (op, a))
            shape.append([] if op == "sum" else shape[a])
            continue
        found = None
        for _ in range(6):
            b = len(tape) - 1 - rng.randrange(min(12, len(tape)))
            if op == "matmul":
                if len(shape[a]) == 2 == len(shape[b]) and shape[a][1] == shape[b][0]:
                    found = b
            elif fit(shape[a], shape[b]):
                found = b
        if found is None:
            if op == "matmul" and len(shape[a]) == 2 and len(tape) + 1 < n:
                base([shape[a][1], rng.choice(side)])
                found = len(tape) - 1
            else:
                continue
        b = found
        if op != "matmul":
            p, q = [1] * (3 - len(shape[a])) + shape[a], [1] * (3 - len(shape[b])) + shape[b]
            s = [max(x, y) for x, y in zip(p, q)][3 - max(len(shape[a]), len(shape[b])):]
            if len(s) == 3 and s[0] * s[1] * s[2] > 1000000:
                continue
        else:
            s = [shape[a][0], shape[b][1]]
        if rng.random() < 0.5 and op != "matmul":
            a, b = b, a
        tape.append("%s %d %d" % (op, a, b))
        shape.append(s)
    out.append(str(len(tape)))
    out += tape
print("\n".join(out))
