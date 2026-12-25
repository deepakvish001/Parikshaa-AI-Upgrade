import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind = A[1], A[2], A[3]
es = []
def closed(nodes, length):
    length = max(2, length - length % 2)
    size = len(nodes)
    if size == 2:
        seq = [nodes[i % 2] for i in range(length)]
    else:
        seq = [nodes[rng.randrange(size)]]
        while len(seq) < length:
            x = nodes[rng.randrange(size)]
            if x != seq[-1] and (len(seq) < length - 1 or x != seq[0]):
                seq.append(x)
    return [(seq[i], seq[(i + 1) % length], "RB"[i % 2]) for i in range(length)]
everyone = list(range(1, n + 1))
if kind == "flower":
    for i in range(m // 2):
        x = rng.randint(2, n)
        es += [(1, x, "R"), (x, 1, "B")]
elif kind == "petals":
    for i in range(2, n - 2, 3):
        if len(es) + 4 <= m:
            es += [(1, i, "R"), (i, i + 1, "B"), (i + 1, i + 2, "R"), (i + 2, 1, "B")]
elif kind == "chain":
    for i in range(1, n - 2, 3):
        if len(es) + 4 <= m:
            es += [(i, i + 1, "R"), (i + 1, i + 3, "B"), (i + 3, i + 2, "R"), (i + 2, i, "B")]
elif kind == "two":
    half = max(2, n // 2)
    es = closed(everyone[:half], m // 2) + closed(everyone[half:], m // 2)
else:
    es = closed(everyone, m - 1 if kind == "odd" else m)
    if kind == "odd":
        es.append((1, 2, "R"))
    elif kind == "flip":
        i = rng.randrange(len(es))
        a, b, c = es[i]
        es[i] = (a, b, "R" if c == "B" else "B")
    elif kind == "drop":
        es.pop(rng.randrange(len(es)))
es = es or [(1, 2, "R")]
name = perm(n)
rng.shuffle(es)
print(n, len(es))
for a, b, c in es:
    if rng.random() < 0.5:
        a, b = b, a
    print(name[a - 1], name[b - 1], c)
