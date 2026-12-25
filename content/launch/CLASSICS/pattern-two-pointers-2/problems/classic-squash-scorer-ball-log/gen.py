import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
s = []
if kind == "same":
    s = [rng.choice("dW")] * n
elif kind == "alt":
    s = list(("ds" * n)[:n])
elif kind == "case":
    s = [rng.choice("wW") for _ in range(n)]
elif kind == "distinct":
    s = [rng.choice("abcdefghij") for _ in range(n)]
else:
    lengths = [1, 2, 2, 3, 4] if kind == "runs" else [1, 2, 9, 10, 11, 12, 19, 21, 99, 100, 101]
    while len(s) < n:
        s += [rng.choice("dsWF")] * rng.choice(lengths)
    s = s[:n]
print("".join(s))
