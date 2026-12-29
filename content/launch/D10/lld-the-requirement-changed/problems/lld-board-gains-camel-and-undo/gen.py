import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows, pieces, done, undone = [], {}, [], []
n = 0
kinds = {"mix": ["elephant", "horse", "camel", "runner"], "camel": ["camel", "camel", "horse"], "runner": ["runner", "runner", "camel"]}[kind]
def start():
    global n
    n = rng.randint(4, 6 if q < 300 else 8)
    rows.append(f"board {n}")
    pieces.clear(); done.clear(); undone.clear()
    for _ in range(rng.randint(5, 3 * n)):
        r, c, side, k = rng.randrange(n), rng.randrange(n), rng.choice(["white", "black"]), rng.choice(kinds)
        rows.append(f"place {r} {c} {side} {k}")
        pieces.setdefault((r, c), (side, k, 3 if k == "runner" else 1))
def way(k):
    a, b = rng.choice([1, -1]), rng.choice([1, -1])
    if k == "horse":
        return rng.choice([(2 * a, b), (a, 2 * b)])
    if k == "runner":
        return (a, b)
    if k == "camel":
        return rng.choice([(3 * a, 0), (0, 3 * a), (3 * a, 0), (0, 3 * a), (a, b), (a, 0), (0, b)])
    d = rng.randint(1, n - 1) * a
    return rng.choice([(d, 0), (0, d)])
def fine(s, t):
    side, k, left = pieces[s]
    if t in pieces and pieces[t][0] == side:
        return False
    dr, dc = t[0] - s[0], t[1] - s[1]
    if k == "runner":
        return left > 0
    if k == "camel":
        return max(abs(dr), abs(dc)) == 1 or left > 0
    if k == "elephant":
        d = abs(dr) + abs(dc)
        return all((s[0] + dr // d * i, s[1] + dc // d * i) not in pieces for i in range(1, d))
    return True
start()
length = rng.randint(40, 120)
while len(rows) < q - 1:
    length -= 1
    if length < 0 and q - len(rows) > 60 and kind != "camel":
        start()
        length = rng.randint(60, 300)
    x = rng.random()
    if x < 0.55:
        turn = "white" if len(done) % 2 == 0 else "black"
        own = [s for s in sorted(pieces) if pieces[s][0] == turn]
        s = rng.choice(own) if own and rng.random() < 0.93 else (rng.randrange(n), rng.randrange(n))
        t = (rng.randrange(n), rng.randrange(n))
        good = False
        for _ in range(12):
            if s not in pieces:
                break
            d = way(pieces[s][1])
            u = (s[0] + d[0], s[1] + d[1])
            if 0 <= u[0] < n and 0 <= u[1] < n:
                t = u
                good = pieces[s][0] == turn and fine(s, t)
                if good or rng.random() < 0.2:
                    break
        rows.append(f"move {s[0]} {s[1]} {t[0]} {t[1]}")
        if good:
            done.append(dict(pieces))
            undone.clear()
            side, k, left = pieces.pop(s)
            leap = k == "runner" or k == "camel" and abs(t[0] - s[0]) + abs(t[1] - s[1]) == 3
            pieces[t] = (side, k, left - leap)
    elif x < 0.77:
        for _ in range(rng.randint(1, 3)):
            if len(rows) < q - 1:
                rows.append("undo")
                if done:
                    undone.append(dict(pieces))
                    back = done.pop()
                    pieces.clear(); pieces.update(back)
    elif x < 0.86:
        rows.append("redo")
        if undone:
            done.append(dict(pieces))
            back = undone.pop()
            pieces.clear(); pieces.update(back)
    elif x < 0.92:
        rows.append(f"taken {rng.choice(['white', 'black'])}")
    else:
        rows.append("show")
rows = rows[:q - 1]
rows.append("show")
print(q)
print("\n".join(rows))
