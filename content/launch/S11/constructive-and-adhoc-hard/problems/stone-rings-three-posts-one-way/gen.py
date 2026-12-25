import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
cases = []


def word(n, letters="ABC"):
    return "".join(rng.choice(letters) for _ in range(n))


def shift(w, d):
    return "".join("ABC"[("ABC".index(c) + d) % 3] for c in w)


if kind == "tiny":
    for _ in range(A[2]):
        n = rng.randint(1, 8)
        cases.append((word(n), word(n)))
elif kind == "tiny_towers":
    for _ in range(A[2]):
        n = rng.randint(1, 8)
        x = rng.choice("ABC") * n
        cases.append(rng.choice([(x, word(n)), (word(n), x), (x, shift(x, 1)), (x, shift(x, 2))]))
elif kind == "tiny_tail":
    for _ in range(A[2]):
        n = rng.randint(2, 8)
        tail = word(rng.randint(1, n - 1))
        cases.append((word(n - len(tail)) + tail, word(n - len(tail)) + tail))
elif kind == "many":
    for _ in range(1000):
        n = rng.randint(1, 200)
        cases.append((word(n), word(n)))
elif kind == "big":
    n = A[2]
    cases.append((word(n), word(n)))
elif kind == "towers":
    n = A[2]
    x = rng.choice("ABC") * n
    cases.append((x, shift(x, A[3])))
elif kind == "worst":
    n = A[2]
    block = word(3)
    s = (block * n)[:n]
    cases.append((s, shift(s, A[3])))
elif kind == "long_tail":
    n = A[2]
    tail = word(n - 5)
    cases.append((word(5) + tail, word(5) + tail))
elif kind == "two_letters":
    n = A[2]
    cases.append((word(n, "AB"), word(n, "BC")))
print(len(cases))
for s, t in cases:
    print(s)
    print(t)
