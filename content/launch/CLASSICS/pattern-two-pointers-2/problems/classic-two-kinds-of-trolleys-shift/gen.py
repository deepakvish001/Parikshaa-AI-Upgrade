import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]


def valid_pair(n, density):
    before = ["_"] * n
    for i in range(n):
        if rng.random() < density:
            before[i] = rng.choice("LR")
    pieces = [(i, c) for i, c in enumerate(before) if c != "_"]
    after = ["_"] * n
    last = -1
    for k, (i, c) in enumerate(pieces):
        room = n - (len(pieces) - k)
        if c == "L":
            low, high = last + 1, i
        else:
            low, high = max(i, last + 1), room
        if low > min(high, room):
            low = high = last + 1
        p = rng.randint(low, min(high, room))
        after[p] = c
        last = p
    return "".join(before), "".join(after)


def one(n):
    if kind == "valid":
        return valid_pair(n, rng.choice([0.3, 0.6]))
    if kind == "random":
        return tuple("".join(rng.choice("LR___") for _ in range(n)) for _ in range(2))
    if kind == "back":
        a, b = valid_pair(n, 0.4)
        return b, a
    if kind == "nudge":
        a, b = valid_pair(n, 0.5)
        b = list(b)
        i = rng.randrange(n)
        j = rng.randrange(n)
        b[i], b[j] = b[j], b[i]
        return a, "".join(b)
    if kind == "cross":
        a = ["_"] * n
        if n >= 3:
            a[0], a[n - 1] = "R", "L"
            b = ["_"] * n
            b[0], b[1] = "L", "R"
            return "".join(a), "".join(b)
        return "_" * n, "_" * n
    if kind == "packed":
        k = n // 2
        return "R" * k + "_" * (n - k), "_" * (n - k) + "R" * k
    if kind == "packedbad":
        k = n // 2
        return "R" * k + "_" * (n - k - 1) + "L", "_" * (n - k - 1) + "R" * k + "L"
    if kind == "lastfail":
        k = n - 2
        return "R" * k + "_L", "_" + "R" * k + "L"
    if kind == "leftpacked":
        k = n * 3 // 4
        return "_" * (n - k) + "L" * k, "L" * k + "_" * (n - k)
    raise ValueError(kind)


print(t)
for _ in range(t):
    a, b = one(n)
    print(a)
    print(b)
