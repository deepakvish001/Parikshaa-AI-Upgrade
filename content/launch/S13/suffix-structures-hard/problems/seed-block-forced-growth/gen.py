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
    if kind == "mirror":
        half = word((n + 1) // 2, "ab")
        return (half + half[::-1])[:n]
    if kind == "steps":
        out, size = [], 1
        while sum(map(len, out)) < n:
            out.append("a" * size + "b")
            size += 1
        return "".join(out)[:n]
    if kind == "tail":
        return "a" * (n - 1) + "b"
    if kind == "deep":
        return "".join(rng.choice(["aaab", "aabb"]) for _ in range(n // 4 + 1))[:n]
    raise ValueError(kind)
n, kind, q, ask = A[1], A[2], A[3], A[4]
if kind == "words":
    # a few long words in random order: long forced growth on both sides
    size = max(2, int(n**0.5) // 2)
    pool = ["".join(rng.choice("abcd") for _ in range(size)) for _ in range(4)]
    s = "".join(rng.choice(pool) for _ in range(n // size + 1))[:n]
else:
    s = text(n, kind)
print(n, q)
print(s)
for _ in range(q):
    if ask == "short":
        l = rng.randint(1, n)
        r = min(n, l + rng.randint(0, 18))
    elif ask == "ends":
        r = n - rng.randint(0, min(3, n - 1))
        l = max(1, r - rng.randint(0, 3))
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    print(l, r)
