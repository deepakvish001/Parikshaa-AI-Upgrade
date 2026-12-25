# Args: n m kind. kind: random, any, down (every rule backwards), up (every rule forwards), twist (a
# chain in shuffled order), tail (a circle at the end of a long chain), fan (one gate frees many on both sides)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
order = list(range(1, n + 1))
rng.shuffle(order)
es = set()


def show(rules):
    rng.shuffle(rules)
    print(n, len(rules))
    for u, v in rules:
        print(u, v)
    sys.exit()


if kind == "up":
    show([(i, i + 1) for i in range(1, min(n, m + 1))])
if kind == "twist":
    show([(order[i], order[i + 1]) for i in range(min(n - 1, m))])
if kind == "tail":
    size = min(n, m)
    show([(i + 1, i) for i in range(1, size)] + [(1, 3)])
if kind == "fan":
    hub = n // 2
    others = [g for g in range(1, n + 1) if g != hub]
    rng.shuffle(others)
    first = others[: m // 2]
    show([(hub, g) for g in first] + list(zip(first, others[m // 2 : m // 2 + m - len(first)])))
if kind == "down":
    es = {(i + 1, i) for i in range(1, n)}
elif kind == "any":
    while len(es) < min(m, n * (n - 1)):
        es.add(tuple(rng.sample(range(1, n + 1), 2)))
else:
    while len(es) < min(m, n * (n - 1) // 2):
        i, j = sorted(rng.sample(range(n), 2))
        es.add((order[i], order[j]))
es = sorted(es)
rng.shuffle(es)
print(n, len(es))
for u, v in es:
    print(u, v)
