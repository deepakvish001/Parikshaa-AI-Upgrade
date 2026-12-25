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
n, kind = A[1], A[2]
def word(size, letters):
    return "".join(rng.choice(letters) for _ in range(size))
if kind == "odd":
    # an odd number of copies with small gaps between them
    part = word(rng.randint(1, max(1, n // 8)), "ab")
    s = ""
    while len(s) < n:
        s += part + word(rng.randint(0, 2), "cd")
    s = s[:n]
elif kind == "dense":
    # a crowded middle and single copies far outside
    part = word(rng.randint(1, 3), "ab")
    side = word(n // 5, "cde")
    mid = part * (n // len(part) + 1)
    room = max(1, n - 2 * len(side) - 2 * len(part))
    s = (part + side + mid[:room] + side[::-1] + part)[:n]
else:
    s = text(n, kind)
print(len(s))
print(s)
