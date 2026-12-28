import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, top, kind = A[0], A[1], A[2], A[3]


def size(shape):
    n = 1
    for s in shape:
        n *= s
    return n


out = [str(t)]
for _ in range(t):
    if kind == "full":
        shape = rng.choice([[20, 30, top // 600], [top // 1000, 10, 100], [10, 10, 10, top // 1000]])
    elif kind == "cube":
        shape = [2] * rng.randint(3, 4) if rng.random() < 0.6 else [3, 3, 3]
    else:
        shape = [rng.randint(1, 4) for _ in range(rng.randint(1, 4))]
    made, lines = [shape], ["leaf " + " ".join(map(str, shape))]
    steps = rng.randint(1, 6) if kind != "full" else 6
    for s in range(steps):
        i = len(made) - 1 if rng.random() < 0.85 else rng.randrange(len(made))
        shape = made[i]
        d = len(shape)
        do = rng.choice(["turn", "turn", "reshape", "glue"])
        if kind == "cube":
            do = rng.choice(["turn", "turn", "turn", "glue"])
        if kind == "glue":
            do = rng.choice(["glue", "glue", "reshape", "turn"])
        if kind == "full":
            do = ["turn", "glue", "turn", "reshape", "turn", "turn"][s]
        if do == "turn":
            axes = list(range(d))
            rng.shuffle(axes)
            if d >= 3 and rng.random() < 0.6:
                r = rng.randint(1, d - 1)
                axes = list(range(r, d)) + list(range(r))
            new = [shape[a] for a in axes]
            lines.append("turn %d " % i + " ".join(str(a - d if rng.random() < 0.3 else a) for a in axes))
        elif do == "reshape":
            n, new = size(shape), []
            while n > 1 and len(new) < 3:
                f = rng.choice([k for k in range(1, min(n, 400) + 1) if n % k == 0])
                new.append(f)
                n //= f
            new.append(n)
            rng.shuffle(new)
            lines.append("reshape %d " % i + " ".join(map(str, new)))
        else:
            axis = rng.randrange(d)
            fits = [j for j in range(len(made)) if len(made[j]) == d and all(made[j][q] == shape[q] for q in range(d) if q != axis)]
            parts = [i] + [rng.choice(fits) for _ in range(rng.randint(0, 2))]
            if len(parts) == 1 or rng.random() < 0.5:
                extra = shape[:]
                extra[axis] = rng.randint(1, 5)
                made.append(extra)
                lines.append("leaf " + " ".join(map(str, extra)))
                parts.append(len(made) - 1)
            if kind == "full":
                parts = [i, len(made) - 1] if len(made) - 1 != i else [i, i]
            rng.shuffle(parts)
            new = shape[:]
            new[axis] = sum(made[j][axis] for j in parts)
            if size(new) > 1000 and kind != "full":
                continue
            lines.append("glue %d " % (axis - d if rng.random() < 0.3 else axis) + " ".join(map(str, parts)))
        made.append(new)
        if len(made) >= 11:
            break
    out.append(str(len(lines)))
    out += lines
    out.append(" ".join(str(rng.randint(-100, 100)) for _ in range(size(made[-1]))))
print("\n".join(out))
