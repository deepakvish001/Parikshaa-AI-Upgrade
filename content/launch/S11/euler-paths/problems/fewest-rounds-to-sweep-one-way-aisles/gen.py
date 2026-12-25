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
def walk(nodes, length, closed):
    def other(*avoid):
        while True:
            x = nodes[rng.randrange(len(nodes))]
            if x not in avoid:
                return x
    seq = [nodes[rng.randrange(len(nodes))]]
    for i in range(length - (1 if closed else 0)):
        seq.append(other(seq[-1]))
    if closed:
        if seq[-1] == seq[0]:
            seq[-1] = other(seq[0])
        seq.append(seq[0])
    return [(a, b) for a, b in zip(seq, seq[1:]) if a != b]
everyone = list(range(1, n + 1))
if kind == "ring":
    es = [(i, i % n + 1) for i in range(1, n + 1)]
elif kind == "path":
    es = [(i, i + 1) for i in range(1, n)]
elif kind == "outstar":
    es = [(1, rng.randint(2, n)) for _ in range(m)]
elif kind == "instar":
    es = [(rng.randint(2, n), 1) for _ in range(m)]
elif kind == "flower":
    for i in range(m // 2):
        x = rng.randint(2, n)
        es += [(1, x), (x, 1)]
elif kind == "rings":
    for i in range(1, n, 2):
        es += [(i, i + 1), (i + 1, i)]
elif kind == "parts":
    rng.shuffle(everyone)
    size = max(2, n // 3)
    for k in range(0, n, size):
        group = everyone[k:k + size]
        if len(group) > 2:
            es += walk(group, max(2, m // 3), rng.random() < 0.5)
elif kind == "closed":
    es = walk(everyone, m, True)
elif kind == "long":
    es = walk(everyone, m, False)
else:
    for _ in range(m):
        es.append(tuple(rng.sample(everyone, 2)))
es = es[:50000] or [(1, 2)]
name = perm(n)
if kind != "flower":
    rng.shuffle(es)
print(n, len(es))
for a, b in es:
    print(name[a - 1], name[b - 1])
