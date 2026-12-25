import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, q, kind = A[1], A[2], A[3]
print(k, q)
if kind == "deep":
    half = q // 2
    for i in range(half):
        print(1, 1)
    for _ in range(q - half):
        print(5, half - rng.randint(0, 100))
else:
    nxt, prv = {}, {}

    def link(x, y):
        nxt[x] = y
        prv[y] = x

    def cut(a, b):
        link(prv[a], nxt[b])

    def after(x, a, b):
        y = nxt[x]
        link(x, a)
        link(b, y)

    for t in range(1, k + 1):
        link(-2 * t, -2 * t - 1)
    live, pos, shed, made = [], {}, [], 0

    def add(c):
        pos[c] = len(live)
        live.append(c)

    def drop(c):
        i = pos.pop(c)
        last = live.pop()
        if last != c:
            live[i] = last
            pos[last] = i

    weights = {"mix": [25, 18, 14, 6, 14, 8, 8, 7], "blocks": [30, 5, 35, 2, 13, 3, 3, 9],
               "shed": [22, 8, 6, 3, 9, 24, 20, 8], "moves": [20, 40, 8, 4, 18, 3, 3, 4],
               "bare": [8, 12, 12, 25, 10, 12, 8, 13]}[kind]
    for i in range(q):
        op = rng.choices(range(1, 9), weights)[0]
        if op in (2, 3, 4, 5) and len(live) < (2 if op == 2 else 1):
            op = 1
        if op == 1:
            t = rng.randint(1, k)
            made += 1
            add(made)
            after(prv[-2 * t - 1], made, made)
            print(1, t)
        elif op == 2:
            c, d = rng.sample(live, 2)
            if rng.randint(1, 5) == 1 and nxt[d] > 0:
                c = nxt[d]
            cut(c, c)
            after(d, c, c)
            print(2, c, d)
        elif op == 3:
            a = rng.choice(live)
            b = a
            for _ in range(rng.choice([0, 1, 2, 3, 8])):
                if nxt[b] > 0:
                    b = nxt[b]
            t = rng.randint(1, k)
            cut(a, b)
            after(prv[-2 * t - 1], a, b)
            print(3, a, b, t)
        elif op == 4:
            c = rng.choice(live)
            drop(c)
            cut(c, c)
            print(4, c)
        elif op == 5:
            print(5, rng.choice(live))
        else:
            t = rng.randint(1, k)
            print(op, t)
            if op == 6 and nxt[-2 * t] > 0:
                c = nxt[-2 * t]
                cut(c, c)
                drop(c)
                shed.append(c)
            elif op == 7 and shed:
                c = shed.pop(0)
                after(-2 * t, c, c)
                add(c)
