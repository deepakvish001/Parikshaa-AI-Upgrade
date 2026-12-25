import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

members, kind = A[1], A[2]
kids = [[]]
need = [0]


def node(parent):
    kids.append([])
    need.append(0)
    kids[parent].append(len(kids) - 1)
    return len(kids) - 1


def random_tree(v, size, widest):
    todo = [(v, size)]
    while todo:
        v, size = todo.pop()
        parts = rng.randint(2, min(widest, size))
        cuts = sorted(rng.sample(range(1, size), parts - 1))
        for a, b in zip([0] + cuts, cuts + [size]):
            c = node(v)
            if b - a > 1:
                todo.append((c, b - a))


if members > 1:
    if kind in ("random", "yes", "no", "major", "unanimous", "any"):
        random_tree(0, members, 4 if kind != "random" else 7)
    elif kind == "wide":
        for _ in range(members):
            node(0)
    elif kind in ("chain", "chainspare"):
        v = 0
        for i in range(members - 1):
            node(v)
            if i < members - 2:
                v = node(v)
            else:
                node(v)
    elif kind == "comb":
        v = 0
        left = members
        while left > 4:
            v2 = node(v)
            for _ in range(rng.randint(1, 3)):
                node(v)
                left -= 1
            v = v2
        for _ in range(max(1, left)):
            node(v)
    elif kind == "twolevel":
        groups = max(2, int(members ** 0.5))
        left = members
        for g in range(groups):
            size = left // (groups - g)
            left -= size
            if size == 1:
                node(0)
            elif size > 1:
                c = node(0)
                for _ in range(size):
                    node(c)
out = []
stack = [0]
while stack:
    v = stack.pop()
    if isinstance(v, str):
        out.append(v)
        continue
    if not kids[v]:
        if kind == "yes":
            out.append("1")
        elif kind == "no":
            out.append("0")
        else:
            out.append(str(rng.randint(0, 1)))
        continue
    m = len(kids[v])
    if kind == "unanimous":
        k = m if rng.random() < 0.8 else rng.randint(1, m)
    elif kind == "any":
        k = 1 if rng.random() < 0.8 else rng.randint(1, m)
    elif kind in ("major", "chainspare"):
        k = m // 2 + 1 if kind == "major" else rng.randint(1, m)
    elif kind == "chain":
        k = 2 if rng.random() < 0.5 else 1
    else:
        k = rng.randint(1, m)
    out.append(f"{k}(")
    stack.append(")")
    for i in range(m - 1, -1, -1):
        stack.append(kids[v][i])
        if i:
            stack.append(",")
print("".join(out))
