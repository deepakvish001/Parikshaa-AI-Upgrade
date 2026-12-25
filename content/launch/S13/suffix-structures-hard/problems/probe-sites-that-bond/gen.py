import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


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
n, kind, probes = A[1], A[2], A[3]
if kind == "tree":
    # wide runs of equal beads around random bits: a balanced tree with deep nodes
    s = "".join(rng.choice(["a" * 12 + "b", "a" * 6 + "b" * 7]) for _ in range(n // 13 + 1))[:n]
else:
    s = text(n, kind)
if probes == "one":
    a = [1] * n
elif probes == "tiny":
    a = arr(n, 1, min(n, 3))
elif probes == "mixed":
    a = [rng.choice([1, 2, rng.randint(1, n), rng.randint(1, max(1, n // 4))]) for _ in range(n)]
elif probes == "fit":
    # about half of the room to the end of the strand
    a = [max(1, min(n, (n - i) // 2 + rng.randint(-2, 2))) for i in range(n)]
elif probes == "slope":
    a = [min(n, i % 40 + 1) for i in range(n)]
else:
    a = [rng.randint(max(1, n // 2), n) for _ in range(n)]
print(n)
print(s)
print(*a)
