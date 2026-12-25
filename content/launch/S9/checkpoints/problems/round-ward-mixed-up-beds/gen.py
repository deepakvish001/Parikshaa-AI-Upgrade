import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
odd = [x for x in range(1, n + 1) if x % 2 == 1]
even = [x for x in range(1, n + 1) if x % 2 == 0]
if kind == "sorted":
    p = list(range(1, n + 1))
elif kind == "reversed":
    p = list(range(n, 0, -1))
elif kind == "shift":
    p = list(range(2, n + 1)) + [1]
elif kind == "allwrong":
    rng.shuffle(odd)
    rng.shuffle(even)
    p = [0] * n
    for i in range(n):
        first, second = (even, odd) if i % 2 == 0 else (odd, even)
        p[i] = first.pop() if first else second.pop()
elif kind == "samecolour":
    rng.shuffle(odd)
    rng.shuffle(even)
    p = [(odd if i % 2 == 0 else even).pop() for i in range(n)]
elif kind == "onepair":
    p = list(range(1, n + 1))
    i = rng.randrange(n)
    j = (i + 1) % n
    p[i], p[j] = p[j], p[i]
else:
    p = perm(n)
print(n)
print(*p)
