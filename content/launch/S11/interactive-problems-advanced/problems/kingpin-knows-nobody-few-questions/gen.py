import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
print_edges = set()
order = perm(n)
k = order[0]
if kind == "last":
    k = n
if kind == "first":
    k = 1
others = [x for x in range(1, n + 1) if x != k]
spare = max(0, min(60000 - n, A[3] if len(A) > 3 else n))
if kind != "empty":
    for x in others:
        print_edges.add((x, k))
if n > 1:
    for _ in range(spare):
        a, b = rng.choice(others), rng.randint(1, n)
        if a != b:
            print_edges.add((a, b))
if n > 1 and kind == "onemissing":
    print_edges.discard((rng.choice(others), k))
if n > 1 and kind == "lastmissing":
    print_edges.discard((max(others), k))
if n > 1 and kind == "knowsone":
    print_edges.add((k, rng.choice(others)))
if n > 1 and kind == "knowslast":
    print_edges.add((k, max(others)))
if kind == "cycle" and n > 1:
    print_edges = {(i, i % n + 1) for i in range(1, n + 1)}
if kind == "random":
    print_edges = set()
    for _ in range(min(3 * n, 60000)):
        a, b = rng.randint(1, n), rng.randint(1, n)
        if a != b:
            print_edges.add((a, b))
out = sorted(print_edges)
rng.shuffle(out)
print(n, len(out))
for a, b in out:
    print(a, b)
