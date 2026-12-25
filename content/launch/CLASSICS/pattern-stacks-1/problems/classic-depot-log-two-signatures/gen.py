import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    s = "".join(rng.choice("()") for _ in range(n))
elif kind == "open":
    s = "(" * n
elif kind == "close":
    s = ")" * n
elif kind == "nested":
    k = max(1, n // 3)
    s = "(" * k + ")" * (2 * k)
elif kind == "split":
    s = ("()(" * n)[:n]
elif kind == "good":
    parts, depth, left = [], 0, max(1, n // 3)
    while left or depth:
        if left and (not depth or rng.random() < 0.5):
            parts.append("(")
            depth += 1
            left -= 1
        else:
            parts.append("))")
            depth -= 1
    s = "".join(parts)
elif kind == "broken":
    k = max(1, n // 3)
    t = list("(" * k + ")" * (2 * k))
    for _ in range(max(1, n // 20)):
        t[rng.randrange(len(t))] = rng.choice("()")
    s = "".join(t)
else:
    s = "".join(rng.choice(["(", "))", ")", "())"]) for _ in range(n))[:n]
print(s)
