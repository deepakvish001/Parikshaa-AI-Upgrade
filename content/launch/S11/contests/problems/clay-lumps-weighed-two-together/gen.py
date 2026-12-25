import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 10 if A[4] == "small" else 10**9
w = [0] + [rng.randint(1, top) for _ in range(n)]
ev = []


def read(a, b):
    ev.append(f"+ {a} {b} {w[a] + w[b]}")


def ask(a, b):
    ev.append(f"? {a} {b}")


def two():
    return rng.sample(range(1, n + 1), 2)


if kind == "mix":
    for _ in range(q - 1):
        if rng.random() < 0.55:
            read(*two())
        else:
            ask(*two())
elif kind == "bip":
    for _ in range(q - 1):
        a, b = two()
        if rng.random() < 0.5 and (a + b) % 2 == 1:
            read(a, b)
        else:
            ask(a, b)
elif kind == "halves":
    h = n // 2
    for lo, hi in ((1, h), (h + 1, n)):
        for v in range(lo + 1, hi + 1):
            read(v, rng.randint(lo, v - 1))
        if hi - lo >= 2:
            read(lo, lo + 1)
            read(lo + 1, lo + 2)
            read(lo, lo + 2)
    while len(ev) < q - 1:
        ask(rng.randint(1, h), rng.randint(h + 1, n))
elif kind == "chain" or kind == "loop":
    half = min(n - 1, q // 2)
    for i in range(half, 0, -1):
        read(i, i + 1)
    if kind == "loop":
        read(1, 3)
    while len(ev) < q - 1:
        a = rng.randint(1, max(1, half // 3))
        b = rng.randint(max(2, half - half // 3), half + 1)
        if a != b:
            ask(a, b)
else:
    for v in range(2, min(n, q // 2) + 1):
        read(1, v)
    while len(ev) < q - 1:
        a, b = two()
        ask(1, max(a, b))
ev = ev[: q - 1]
ask(*two())
print(n, len(ev))
print("\n".join(ev))
