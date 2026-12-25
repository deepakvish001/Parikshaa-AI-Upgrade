import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
p = list(range(1, n + 1))
if kind == "reverse":
    p = p[::-1]
elif kind == "shift":
    p = p[1:] + p[:1]
elif kind == "back":
    p = p[-1:] + p[:-1]
elif kind == "sorted":
    pass
elif kind == "half":
    h = n // 2
    p = p[h:] + p[:h]
elif kind == "pairs":
    for i in range(0, n - 1, 2):
        p[i], p[i + 1] = p[i + 1], p[i]
elif kind == "ends":
    if n > 1:
        p[0], p[-1] = p[-1], p[0]
elif kind == "local":
    for i in range(0, n, 4):
        block = p[i:i + 4]
        rng.shuffle(block)
        p[i:i + 4] = block
else:
    rng.shuffle(p)
print(n)
print(*p)
