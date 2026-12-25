import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def word(n, ab, kind):
    if kind == "same":
        return ab[0] * n
    if kind == "period":
        p = "".join(rng.choice(ab) for _ in range(rng.randint(2, 6)))
        return (p * n)[:n]
    if kind == "rare":
        t = [ab[0]] * n
        for _ in range(rng.randint(1, 3)):
            t[rng.randrange(n)] = ab[1]
        return "".join(t)
    if kind == "fib":
        x, y = ab[0], ab[0] + ab[1]
        while len(y) < n:
            x, y = y, y + x
        return y[:n]
    if kind == "thue":
        return "".join(ab[bin(i).count("1") % 2] for i in range(n))
    if kind == "double":
        x = "".join(rng.choice(ab) for _ in range((n + 1) // 2))
        return (x + x)[:n]
    if kind == "mirror":
        x = "".join(rng.choice(ab) for _ in range((n + 1) // 2))
        return (x + x[::-1])[:n]
    if kind == "few":
        return "".join(rng.choice(ab[:2]) for _ in range(n))
    return "".join(rng.choice(ab) for _ in range(n))


n, m, kind, mode = A[1], A[2], A[3], A[4]
ab = "abc"
tape = word(n, ab, kind)
if mode == "free":
    tune = word(m, ab, kind)
elif mode == "other":
    tune = word(m, ab, "random")
elif mode == "missing":
    t = list(word(m, ab, kind))
    t[rng.randrange(m)] = "z"
    tune = "".join(t)
elif mode == "whole":
    tune = (tape[::-1] * (m // n + 1))[:m]
elif mode == "join":
    tune = ((tape[-3:] + tape[::-1][:3]) * m)[:m]
elif mode == "singles":
    tape = "a" * (n - 1) + "b"
    tune = "b" * m
else:
    out = []
    size = 0
    while size < m:
        length = rng.randint(1, max(1, min(n, mode)))
        start = rng.randrange(n - length + 1)
        piece = tape[start:start + length]
        if rng.random() < 0.5:
            piece = piece[::-1]
        out.append(piece)
        size += length
    tune = "".join(out)[:m]
print(tape)
print(tune)
