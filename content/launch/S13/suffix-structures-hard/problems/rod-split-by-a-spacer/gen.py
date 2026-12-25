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
n, m, kind, g = A[1], A[2], A[3], A[4]
def word(size, letters):
    return "".join(rng.choice(letters) for _ in range(size))
if kind == "split":
    # a long rod, split by the spacer in the second strand
    size = max(1, min(n, m - g) * 3 // 4)
    rod = word(size, "ab")
    j = rng.randint(0, size)
    other = rod[:j] + word(g, "ab") + rod[j:]
    a, b = rng.randint(0, n - size), rng.randint(0, m - len(other))
    s = word(a, "ab") + rod + word(n - a - size, "ab")
    t = word(b, "ab") + other + word(m - b - len(other), "ab")
elif kind == "bait":
    # one strand has a long repeat, and a long left part leads to nothing
    k = max(1, min(n, m) // 8)
    x, y = word(k, "ab"), word(k, "cd")
    s = (x + "e" + x[k // 2:] + y + word(n, "xy"))[:n]
    t = (word(m // 3, "pq") + x + "z" * g + y + word(m, "pq"))[:m]
elif kind == "copies":
    # many equal pieces in one strand and few in the other
    k = max(1, n // 20)
    x = word(k, "ab")
    s = "".join(x + rng.choice("cde") for _ in range(n // (k + 1) + 1))[:n]
    t = (word(k // 2, "fg") + x + word(g, "cde") + x + word(m, "fg"))[:m]
elif kind == "near":
    # both strands are the same but for a few atoms
    s = text(n, "two")
    out = list((s + s)[:m])
    for _ in range(max(1, m // 5000)):
        out[rng.randrange(m)] = "c"
    t = "".join(out)
elif kind == "apart":
    s, t = word(n, "ab"), word(m, "cd")
elif kind == "edge":
    # the rod stands completely on one side of the spacer
    rod = word(max(1, min(n, m - g)), "abc")
    s = (rod + word(n, "xy"))[:n]
    t = (word(m, "uv") + rod)[-m:] if rng.random() < 0.5 else (rod + word(m, "uv"))[:m]
else:
    s, t = text(n, kind), text(m, kind)
print(s)
print(t)
print(g)
