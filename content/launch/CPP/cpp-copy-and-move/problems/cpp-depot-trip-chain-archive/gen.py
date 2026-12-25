import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, k, kind = A
w = {'mix': [6, 2, 2, 2, 2, 2, 2], 'grow': [3, 1, 1, 1, 5, 5, 1], 'self': [4, 1, 5, 5, 1, 1, 1], 'drop': [2, 5, 2, 2, 1, 1, 1], 'add': [20, 1, 1, 2, 1, 1, 1]}[kind]
ln = [0] * (k + 1)
old = []
made = 0
lines = []
for _ in range(q):
    op = rng.choices([1, 2, 3, 4, 5, 6, 7], w)[0]
    if op == 7 and not old:
        op = 1
    a = rng.randint(1, k)
    b = a if kind == 'self' and rng.random() < 0.6 else rng.randint(1, k)
    i = rng.randrange(len(old)) if old else 0
    cost = {1: 1, 3: ln[b], 5: ln[a], 7: old[i] if old else 0}.get(op, 0)
    if made + cost > 190000 or (op in (3, 4, 5, 7) and cost > 300):
        op, cost = 2, 0
    made += cost
    if op == 1:
        ln[a] += 1
        lines.append(f"1 {a} {rng.randint(1, 1000000000) if rng.random() < 0.7 else rng.randint(1, 5)}")
    elif op == 2:
        ln[a] = max(0, ln[a] - 1)
        lines.append(f"2 {a}")
    elif op == 3:
        ln[a] = ln[b]
        lines.append(f"3 {a} {b}")
    elif op == 4:
        if a != b:
            ln[a], ln[b] = ln[b], 0
        lines.append(f"4 {a} {b}")
    elif op in (5, 6):
        old.append(ln[a])
        if op == 6:
            ln[a] = 0
        lines.append(f"{op} {a}")
    else:
        ln[a] = old[i]
        lines.append(f"7 {a} {i}")
print(k, q)
print("\n".join(lines))
