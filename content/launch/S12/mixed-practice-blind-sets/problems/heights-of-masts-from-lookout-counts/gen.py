import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]


def reports(h):
    out, stack = [0] * len(h), []
    for i in range(len(h) - 1, -1, -1):
        out[i] = len(stack)
        while stack and stack[-1] <= h[i]:
            stack.pop()
        stack.append(h[i])
    return out


if kind == "equal":
    v = reports([1] * n)
elif kind == "rising":
    v = reports(list(range(1, n + 1)))
elif kind == "falling":
    v = reports(list(range(n, 0, -1)))
elif kind == "two":
    v = reports([rng.randint(1, 2) for _ in range(n)])
elif kind == "few":
    v = reports([rng.randint(1, 5) for _ in range(n)])
elif kind == "zigzag":
    v = reports([i // 2 + 1 if i % 2 else n - i // 2 for i in range(n)])
elif kind == "blocks":
    h = []
    while len(h) < n:
        k = rng.randint(2, 600)
        h += list(range(k, 0, -1)) + [k + rng.randint(0, 3)]
    v = reports(h[:n])
elif kind == "broken":
    v = reports([rng.randint(1, max(2, n // 2)) for _ in range(n)])
    i = rng.randrange(n)
    v[i] = rng.randint(0, min(n, v[i] + 3))
elif kind == "last":
    v = reports([rng.randint(1, n) for _ in range(n)])
    v[-1] = 1
elif kind == "noise":
    v = [rng.randint(0, 3) for _ in range(n - 1)] + [0]
else:
    v = reports([rng.randint(1, n) for _ in range(n)])
print(n)
print(*v)
