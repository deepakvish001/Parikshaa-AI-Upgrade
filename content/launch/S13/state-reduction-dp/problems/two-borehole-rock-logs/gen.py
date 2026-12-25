import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, letters, change, first, step, limit, edits = A[1:9]
abc = "abcdefghijklmnopqrstuvwxyz"[:letters]
if kind in ("same", "plain"):
    a = "a" * n
elif kind == "waves":
    unit = "".join(rng.choice(abc) for _ in range(rng.randint(2, 7)))
    a = (unit * (n // len(unit) + 1))[:n]
elif kind == "bands":
    a = ""
    while len(a) < n:
        a += rng.choice(abc) * rng.randint(1, max(1, n // 20))
    a = a[:n]
else:
    a = "".join(rng.choices(abc, k=n))
if kind == "other":
    b = "".join(rng.choices(abc, k=max(1, n + rng.randint(-edits, edits))))
elif kind == "plain":
    b = "a" * max(1, n - edits)
elif kind == "cross":
    # a block of A is replaced by another block, with extra changes close to it
    x = rng.randint(0, max(0, n - edits))
    b = a[:x] + "".join(rng.choices(abc, k=rng.randint(1, max(1, edits)))) + a[x + edits:]
    b = b or "a"
else:
    # edits: changed metres and lost blocks on both sides
    marks = sorted(rng.randint(0, n) for _ in range(edits))
    out, at = [], 0
    for x in marks:
        if x < at:
            continue
        out.append(a[at:x])
        at = x
        what = rng.randrange(3) if kind != "blocks" else rng.randint(1, 2)
        size = rng.randint(1, 3) if kind != "blocks" else rng.randint(2, 12)
        if what == 0 and at < n:
            out.append(rng.choice(abc))
            at += 1
        elif what == 1:
            at = min(n, at + size)
        elif what == 2:
            out.append("".join(rng.choices(abc, k=size)))
    out.append(a[at:])
    b = "".join(out) or "a"
b = b[:4 * 10**5]
if rng.random() < 0.5:
    a, b = b, a
print(len(a), len(b), change, first, step, limit)
print(a)
print(b)
