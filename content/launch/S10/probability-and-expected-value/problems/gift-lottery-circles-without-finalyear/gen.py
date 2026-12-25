import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
order = list(range(1, n + 1))
rng.shuffle(order)
to = [0] * (n + 1)
def link(seq, close):
    for x, y in zip(seq, seq[1:]):
        to[x] = y
    if close:
        to[seq[-1]] = seq[0]
if kind == "full":
    at = 0
    while at < n:
        step = rng.randint(1, max(1, min(4, n)))
        link(order[at:at + step], True)
        at += step
elif kind == "path":
    link(order, False)
elif kind == "ring":
    link(order, True)
elif kind == "pieces":
    at = 0
    while at < n:
        step = rng.randint(1, max(1, min(4, n)))
        link(order[at:at + step], rng.random() < 0.3)
        at += step
elif kind == "pairs":
    for i in range(0, n - 1, 2):
        link(order[i:i + 2], False)
p = rng.choice([0.15, 0.35, 0.6])
s = ["1" if rng.random() < p else "0" for _ in range(n)]
if kind == "path":
    s = ["0"] * n
    s[order[-1] - 1] = "1"
print(n)
print(*to[1:])
print("".join(s))
