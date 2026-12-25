import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, g = A[1], A[2], A[3], A[4]
def word(size, letters):
    return "".join(rng.choice(letters) for _ in range(size))
def built(s, m, lo, hi):
    out, have = [], 0
    while have < m:
        size = min(rng.randint(lo, hi), len(s))
        i = rng.randint(0, len(s) - size)
        out.append(s[i:i + size])
        have += size
    return "".join(out)[:m]
letters = "abcdefghijklmnopqrstuvwxyz"[:g]
if kind == "random":
    s, t = word(n, letters), word(m, letters)
elif kind == "same":
    s, t = "a" * n, "a" * m
elif kind == "equal":
    s = word(n, letters)
    t = (s * (m // n + 1))[:m]
elif kind == "pieces":
    # the design is glued from pieces of g to 2g beads
    s = word(n, "abc")
    t = built(s, m, g, 2 * g)
elif kind == "mixed":
    # short pieces and long pieces in turn
    s = word(n, "abcd")
    t = ""
    parts = []
    while sum(map(len, parts)) < m:
        parts.append(built(s, rng.randint(1, max(1, m // g)), 1, 3))
        parts.append(built(s, rng.randint(1, max(1, m // g)), max(2, m // g), max(2, m // g)))
    t = "".join(parts)[:m]
elif kind == "chain":
    # "z" stands alone in s, so a run of z in the design needs one jump for each bead
    size = m - m // g
    part = word(n - 1, "abcd")
    s = part[:n // 2] + "z" + part[n // 2:]
    run = "z" * (m // g)
    t = run + (part * (size // max(1, n - 1) + 1))[:size]
    if rng.random() < 0.3:
        t = t[::-1]
        s = s[::-1]
elif kind == "chainends":
    # the run of z stands before and after a long piece
    part = word(n - 1, "abcd")
    s = part + "z"
    side = m // g
    t = "z" * side + part[:max(1, m - 2 * side)] + "z" * side
    t = (t + "z" * m)[:m]
elif kind == "missing":
    # one letter of the design is not in the master strand
    s = word(n, letters)
    t = list(word(m, letters))
    t[rng.randrange(m)] = "z"
    t = "".join(t)
elif kind == "period":
    part = word(g, "ab") + "c"
    s = (part * (n // len(part) + 1))[:n]
    t = (part * (m // len(part) + 2))[1:]
    t = list(t[:m])
    for _ in range(rng.randint(0, 3)):
        t[rng.randrange(m)] = rng.choice("abc")
    t = "".join(t)
    if "c" not in s:
        s = s[:-1] + "c"
elif kind == "steps":
    # the longest piece grows slowly along the design: a, aa, aaa, ... with b between
    s, t, size = "a" * (n - 1) + "b", [], 1
    while sum(map(len, t)) < m:
        t.append("a" * size + "b")
        size += g
    t = "".join(t)[:m]
elif kind == "fib":
    a, b = "a", "ab"
    while len(b) < max(n, m) + 5:
        a, b = b, b + a
    s, t = b[:n], b[3:3 + m]
else:
    raise ValueError(kind)
print(s)
print(t)
