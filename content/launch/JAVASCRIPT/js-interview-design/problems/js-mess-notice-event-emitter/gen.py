import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

s, q, kind = A[1], A[2], A[3]
events = 1 if kind == "one" else 3
boards = 1 if kind in ("one", "full") else 2


def word():
    return "".join(rng.choice("abpqr") for _ in range(rng.randint(1, 6)))


print(s, q)
for i in range(s):
    a = 0 if kind == "quiet" else rng.randint(0, 3)
    ops = {"leave": ["off"], "join": ["on", "once"], "back": ["off", "on", "once"], "nest": ["emit", "once"]}.get(kind, ["on", "once", "off", "emit"])
    parts = [str(a)]
    for _ in range(a):
        op = rng.choice(ops)
        x = word() if op == "emit" else str(rng.randint(1, s))
        parts += [op, str(rng.randint(1, events)), x]
    print(*parts)
for i in range(q):
    r = rng.randint(1, 100)
    b, e = rng.randint(1, boards), rng.randint(1, events)
    cut = 35 if kind == "full" else 55
    if r <= cut:
        op = "once" if rng.randint(1, 3) == 1 else "on"
    elif r <= (45 if kind == "full" else 68):
        op = "off"
    else:
        op = "emit"
    print(op, b, e, word() if op == "emit" else rng.randint(1, s))
