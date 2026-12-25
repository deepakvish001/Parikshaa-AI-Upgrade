import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
def word(alpha, lo, hi):
    return "".join(rng.choice(alpha) for _ in range(rng.randint(lo, hi)))
def smudge(w, k):
    s = list(w)
    for i in rng.sample(range(len(s)), min(k, len(s))):
        s[i] = "."
    return "".join(s)
ops = []
if kind in ("random", "dots", "prefix"):
    alpha = rng.choice(["ab", "abc", "abcd"])
    names = []
    for _ in range(rng.randint(3, 30)):
        if not names or rng.random() < 0.45:
            names.append(word(alpha, 1, 4))
            ops.append(("add", names[-1]))
        elif kind == "prefix":
            w = rng.choice(names)
            ops.append(("find", smudge(w[:rng.randint(1, len(w))], rng.randint(0, 1))))
        elif kind == "dots":
            ops.append(("find", smudge(word(alpha, 1, 4), rng.randint(1, 3))))
        else:
            ops.append(("find", smudge(word(alpha, 1, 4), rng.randint(0, 2))))
    ops.append(("find", smudge(word(alpha, 1, 4), 1)))
elif kind == "branch":
    a, b, c, d = rng.sample("abcdefgh", 4)
    ops = [("find", a + "."), ("add", a + b + c), ("add", d + c + a), ("add", a + c + d), ("find", "." + c + a), ("find", a + "." + d), ("find", "..."), ("find", ".."), ("find", a + "..."), ("find", d + ".."), ("find", b + "..")]
elif kind == "mixed":
    names = [word("abcdefghijklmnopqrstuvwxyz", 3, 25) for _ in range(5000)]
    for w in names:
        ops.append(("add", w))
        x = rng.choice([w, rng.choice(names), word("abcdefgh", 3, 25)])
        ops.append(("find", smudge(x, rng.randint(0, 3))))
elif kind == "scan":
    head = "a" * 18
    tails = "abcdefghij"
    for i in range(5000):
        ops.append(("add", head + "".join(tails[int(d)] for d in str(10000 + i))))
    for _ in range(5000):
        ops.append(("find", head + "".join(rng.choice(tails) for _ in range(4)) + "z"))
else:
    letters = "abcdefghijklmnopqrstuvwxyz"
    for i in range(3000):
        ops.append(("add", letters[i % 26] + letters[i // 26 % 26] + letters[i // 676 % 26] + "q"))
    for _ in range(2500):
        ops.append(("find", rng.choice(["...z", "...q", "..q.", "...qq", "..z"])))
print(len(ops))
for op, text in ops:
    print(op, text)
