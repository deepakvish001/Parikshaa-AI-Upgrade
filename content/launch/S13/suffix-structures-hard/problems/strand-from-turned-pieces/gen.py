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
n, kind, m, mode, k = A[1], A[2], A[3], A[4], A[5]
s = text(n, kind)
if mode == "cuts":
    # t is glued from pieces of s, some of them turned
    t = ""
    while len(t) < m:
        a = rng.randrange(n)
        part = s[a:a + rng.randint(1, max(2, n // 3))]
        t += part[::-1] if rng.random() < 0.5 else part
    t = t[:m]
elif mode == "holes":
    # a few beads that the master strand does not have
    t = list(text(m, kind))
    for _ in range(max(1, m // 10)):
        t[rng.randrange(m)] = "y"
    t = "".join(t)
elif mode == "self":
    t = (s * (m // n + 1))[:m]
elif mode == "single":
    s = "".join("abcdefghijklmnopqrstuvwxyz"[i % 26] for i in range(n))
    t = "".join("acegikmoqsuwy"[i % 13] for i in range(m))
else:
    t = text(m, mode)
print(n, m, min(m, k))
print(s)
print(t)
