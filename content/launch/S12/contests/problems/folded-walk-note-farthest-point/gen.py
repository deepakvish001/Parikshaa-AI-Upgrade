import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size = A[1], A[2]
def small(depth, budget):
    out = []
    steps = 0
    for _ in range(rng.randint(1, size)):
        k = rng.choice([1, 1, 2, 3, 4]) if kind != "digits" else rng.choice([1, 2, 10, 11, 13])
        if depth < 3 and rng.random() < 0.35 and budget // k >= 2:
            inner, s = small(depth + 1, budget // k)
            text = "(" + inner + ")"
        else:
            text, s = rng.choice("NS" if kind == "line" else "NSEW"), 1
        if s * k > budget - steps:
            k = 1
        if steps + s * k > budget and out:
            break
        out.append(("" if k == 1 and rng.random() < 0.7 else str(k)) + text)
        steps += s * k
    return "".join(out), steps
def big_leaf():
    return "%d%s" % (rng.randint(10**8, 4 * 10**9), rng.choice("NSEW"))
if kind in ("random", "line", "digits"):
    note = small(0, 400)[0]
elif kind == "flat":
    parts, length = [], 0
    while length < size - 20:
        p = big_leaf()
        parts.append(p)
        length += len(p)
    note = "".join(parts)
elif kind == "groups":
    parts, length = [], 0
    while length < size - 60:
        body = "".join(rng.choice(["", "2", "7"]) + rng.choice("NSEW") for _ in range(rng.randint(2, 6)))
        p = "%d(%s)" % (rng.randint(2, 10**6), body)
        parts.append(p)
        length += len(p)
    note = "".join(parts)
elif kind == "deep":
    d = size // 4
    note = "".join(rng.choice("NSEW") + "(" for _ in range(d)) + "E" + ")" * d
elif kind == "brackets":
    d = (size - 10) // 2
    note = "1000000000000(" + "(" * (d - 8) + rng.choice("NSEW") + ")" * (d - 8) + ")"
elif kind == "tower":
    parts, length = [], 0
    while length < size - 100:
        note = rng.choice("NSEW") + rng.choice("NSEW")
        for _ in range(rng.randint(5, 25)):
            note = "%d(%s%s)" % (rng.choice([2, 3]), note, rng.choice(["", "N", "S", "E", "W", "3W"]))
            if rng.random() < 0.1:
                break
        x = 1
        parts.append(note)
        length += len(note)
        if len(parts) > 300:
            break
    note = "".join(parts)
elif kind == "giant":
    a, b = rng.sample("NSEW", 2)
    note = "999(1000000(1000000(%s)))999(%s)" % (a, b)
elif kind == "swing":
    k = 10**12
    note = "%d(%dN%dE%dS%dW)" % (rng.randint(10**10, 10**11), size, size + 3, size, size)
else:
    note = "N" * size
print(note)
