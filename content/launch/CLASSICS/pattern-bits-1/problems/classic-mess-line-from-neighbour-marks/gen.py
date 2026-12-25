import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
line = perm(n)
if kind == "first_top":
    at = line.index(n)
    line[0], line[at] = line[at], line[0]
elif kind == "first_one":
    at = line.index(1)
    line[0], line[at] = line[at], line[0]
elif kind == "sorted":
    line = sorted(line)
elif kind == "reversed":
    line = sorted(line, reverse=True)
elif kind == "ends":
    line = sorted(line)
    line = line[1::2] + line[0::2]
elif kind == "last_top":
    at = line.index(n)
    line[-1], line[at] = line[at], line[-1]
print(n)
print(*[line[k] ^ line[k + 1] for k in range(n - 1)])
