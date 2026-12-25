import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "same":
    s = "a" * n
elif kind == "two":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "few":
    s = "".join(rng.choice("aaaaaab") for _ in range(n))
elif kind == "period":
    unit = "".join(rng.choice("ab") for _ in range(rng.randint(1, 6)))
    s = (unit * n)[:n]
elif kind == "noisy":
    unit = "".join(rng.choice("abc") for _ in range(rng.randint(2, 7)))
    s = list((unit * n)[:n])
    for _ in range(max(1, n // 50)):
        s[rng.randrange(n)] = "d"
    s = "".join(s)
elif kind == "blocks":
    head = "".join(rng.choice("ab") for _ in range(max(1, n // rng.randint(5, 9))))
    out = [head]
    size = len(head)
    while size < n:
        piece = head[:rng.randint(1, len(head))] + rng.choice(["", "c", "a"])
        out.append(piece)
        size += len(piece)
    s = "".join(out)[:n]
elif kind == "fib":
    x, y = "a", "ab"
    while len(y) < n:
        x, y = y, y + x
    s = y[:n]
elif kind == "lonely":
    s = "a" + "b" * (n - 1)
else:
    s = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n))
print(s)
