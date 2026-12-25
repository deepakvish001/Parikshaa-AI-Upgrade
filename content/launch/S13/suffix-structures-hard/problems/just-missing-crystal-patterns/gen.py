import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
abc = "abcdefghijklmnopqrstuvwxyz"[:k]
def word(size, letters=abc):
    return "".join(rng.choice(letters) for _ in range(size))
if kind == "random":
    s = word(n)
elif kind == "same":
    s = rng.choice(abc) * n
elif kind == "period":
    part = word(rng.randint(2, max(2, int(n**0.5))))
    s = (part * (n // len(part) + 1))[:n]
elif kind == "broken":
    part = word(rng.randint(1, max(2, n // 6)))
    out = list((part * (n // len(part) + 1))[:n])
    for _ in range(rng.randint(1, 3)):
        out[rng.randrange(n)] = rng.choice(abc)
    s = "".join(out)
elif kind == "fib":
    a, b = abc[-1], abc[-1] + abc[0]
    while len(b) < n:
        a, b = b, b + a
    s = b[:n]
elif kind == "blocks":
    # long equal blocks of one letter between all the other letters
    size = max(1, (n - k + 1) // k)
    s = "".join("a" * size + x for x in abc[1:]) + "a" * n
    s = s[:n]
elif kind == "steps":
    s, size = [], 1
    while sum(map(len, s)) < n:
        s.append("a" * size + rng.choice(abc[1:] or abc))
        size += max(1, n // 2000)
    s = "".join(s)[:n]
elif kind == "twice":
    half = word((n + 1) // 2)
    s = (half + half)[:n]
elif kind == "tail":
    # one letter only, and the others at the very end
    s = "a" * (n - n // 4) + word(n // 4)
else:
    raise ValueError(kind)
print(n, k)
print(s)
