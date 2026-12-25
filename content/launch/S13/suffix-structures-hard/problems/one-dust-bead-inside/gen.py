import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def text(n, kind):
    def word(size, letters):
        return "".join(rng.choice(letters) for _ in range(size))
    if kind == "same":
        return "k" * n
    if kind == "wide":
        return word(n, "abcdefghijklmnopqrstuvwxyz")
    if kind == "two":
        return word(n, "ab")
    if kind == "three":
        return word(n, "xyz")
    if kind == "period":
        part = word(rng.randint(2, max(2, int(n**0.5))), "abc")
        return (part * (n // len(part) + 1))[:n]
    if kind == "broken":
        part = word(rng.randint(1, max(2, n // 6)), "ab")
        out = list((part * (n // len(part) + 1))[:n])
        for _ in range(rng.randint(1, 3)):
            out[rng.randrange(n)] = rng.choice("abc")
        return "".join(out)
    if kind == "fib":
        a, b = "a", "ab"
        while len(b) < n:
            a, b = b, b + a
        return b[:n]
    if kind == "twice":
        half = word((n + 1) // 2, "pqrs")
        return (half + half)[:n]
    if kind == "runs":
        s = ""
        while len(s) < n:
            s += word(rng.randint(1, 4), "ab") * rng.randint(2, max(3, n // 40)) + rng.choice(["", "c", "d"])
        return s[:n]
    if kind == "steps":
        out, size = [], 1
        while size * (size + 1) // 2 < n:
            out.append("a" * size + "b")
            size += 1
        return ("".join(out) + "a" * n)[:n]
    raise ValueError(kind)
n, total, kind, how = A[1], A[2], A[3], A[4]
s = text(n, kind)
letters = sorted(set(s))
designs, left = [], total
def cut(size):
    # a piece of the strand without one inner bead
    size = min(size, n - 1)
    a = rng.randint(0, n - size - 1)
    j = rng.randint(1, size - 1)
    w = s[a:a + size + 1]
    return w[:j] + w[j + 1:]
if how == "whole":
    designs.append(cut(min(total, n - 1)))
elif how == "ladder":
    size = 2
    while size <= left and size < n:
        designs.append(s[:size])
        left -= size
        size += 1
else:
    while left >= 2 and len(designs) < 50000:
        size = {"short": rng.randint(2, 4), "five": 5, "mid": rng.randint(5, 40), "pair": 2, "mix": rng.randint(2, 8),
                "long": rng.randint(max(2, n // 4), max(2, n - 1))}[how]
        size = max(2, min(size, left))
        r = rng.random()
        if how in ("five", "pair") or n < 3 or r < 0.2:
            p = "".join(rng.choice(letters) for _ in range(size))
        elif r < 0.75:
            p = cut(size)
        else:
            a = rng.randint(0, max(0, n - size))
            p = s[a:a + size]
        if len(p) < 2:
            p = s[0] * 2
        designs.append(p)
        left -= len(p)
print(s)
print(len(designs))
for p in designs:
    print(p)
