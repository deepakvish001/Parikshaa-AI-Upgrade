import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, L, kind, size = A[1], A[2], A[3], A[4]
lines = []
if kind == "long":
    p = list(range(2, n))
    rng.shuffle(p)
    lines = [[1] + p + [n]]
elif kind == "early":
    # the long line is met first near its end (1 boarding), and only later at its first island
    p = list(range(2, n))
    rng.shuffle(p)
    via, head, rest = p[0], p[1], p[2 : min(n - 2, 50000)]
    lines = [[head, n] + rest, [1, rest[-1]], [1, via], [via, head]]
    rng.shuffle(lines)
elif kind == "rev":
    # a chain in which every boat sails the wrong way
    p = list(range(2, n))
    rng.shuffle(p)
    p = [1] + p + [n]
    lines = [p[i : i + size][::-1] for i in range(0, n - 1, size - 1)]
    rng.shuffle(lines)
elif kind == "hub":
    # very many two-island lines from island 1, and only one of those islands goes on to n
    p = list(range(2, n))
    rng.shuffle(p)
    lines = [[1, x] for x in p[: L - 1]]
    lines.append([p[L - 2], n])
    rng.shuffle(lines)
elif kind == "chain":
    p = list(range(2, n))
    rng.shuffle(p)
    p = [1] + p + [n]
    lines = [p[i : i + size] for i in range(0, n - 1, size - 1)]
    rng.shuffle(lines)
else:
    total = 0
    for _ in range(L):
        c = rng.randint(2, max(2, min(size, n)))
        if n < 2 or total + c > 60000:
            break
        total += c
        lines.append(rng.sample(range(1, n + 1), c))
print(n, len(lines))
for line in lines:
    print(len(line), *line)
