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
n, kind = A[1], A[2]
def rand(size, letters):
    return "".join(rng.choice(letters) for _ in range(size))
if kind == "far":
    # one copy far away on one side: its gap disappears further down
    part = rand(rng.randint(1, 3), "ab")
    run = part * (n // len(part) + 1)
    s = (part + rand(n // 3, "cd") + run)[:n]
    s = s if rng.random() < 0.5 else s[::-1]
elif kind == "runs":
    # runs with different periods, split by single beads
    s = ""
    while len(s) < n:
        part = rand(rng.randint(1, 4), "ab")
        s += part * rng.randint(2, max(3, n // 40)) + rng.choice(["", "c", "d"])
    s = s[:n]
elif kind == "touch":
    part = rand(max(1, n // 5), "abc")
    s = (part * 3 + "e" + part + rand(n, "ab"))[:n]
else:
    s = text(n, kind)
print(n)
print(s)
