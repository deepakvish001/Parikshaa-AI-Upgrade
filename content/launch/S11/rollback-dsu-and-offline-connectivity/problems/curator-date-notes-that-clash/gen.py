import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
names = list(range(1, n + 1))
rng.shuffle(names)
lines = []
up = []
count = 0
def pin(u, v, d):
    global count
    count += 1
    up.append(count)
    lines.append("+ %d %d %d" % (u, v, d))
def drop():
    j = up.pop(rng.randrange(len(up)))
    lines.append("- %d" % j)
def ask(u, v):
    lines.append("? %d %d" % (u, v))
def room():
    return rng.randint(1, n)
if kind in ("chain", "bigyears", "flip"):
    for i in range(min(n - 1, q // 2)):
        d = 10**9 if kind == "bigyears" else rng.randint(-10**9, 10**9)
        pin(names[i], names[i + 1], d)
    end = count
    step = 0
    while len(lines) < q:
        step += 1
        if kind == "flip" and step % 4 == 1 and len(lines) + 3 < q:
            a = rng.randint(0, end)
            pin(names[a], names[a], 1)
            ask(names[rng.randint(0, end)], names[rng.randint(0, end)])
            lines.append("- %d" % up.pop())
        else:
            a, b = rng.randint(0, end // 30), end - rng.randint(0, end // 30)
            if rng.random() < 0.5:
                a, b = b, a
            ask(names[a], names[b])
elif kind == "star":
    hub = names[0]
    leaf = 1
    while len(lines) < q:
        if leaf < n and len(lines) < q // 2:
            pin(hub, names[leaf], rng.randint(-10**9, 10**9))
            leaf += 1
        else:
            if rng.random() < 0.2 and up:
                drop()
            else:
                ask(names[rng.randrange(leaf)], names[rng.randrange(leaf)])
else:
    years = [rng.randint(-20, 20) for _ in range(n + 1)]
    wrong = {"any": 0.2, "true": 0.0, "lies": 0.7, "parts": 0.15, "churn": 0.02}[kind]
    half = max(1, n // 2)
    def pair():
        if kind == "parts" and n > 1:
            lo, hi = (1, half) if rng.random() < 0.5 else (half + 1, n)
            return rng.randint(lo, hi), rng.randint(lo, hi)
        return room(), room()
    while len(lines) < q:
        x = rng.random()
        if x < 0.45:
            u, v = pair()
            d = years[v] - years[u]
            if rng.random() < wrong:
                d += rng.choice((-1, 1))
            pin(u, v, d)
        elif x < 0.65 and up:
            drop()
        else:
            u, v = (room(), room()) if rng.random() < 0.3 else pair()
            ask(u, v)
if not any(t[0] == "?" for t in lines):
    last = lines.pop()
    lines.append("? %d %d" % (room(), room()))
print(n, len(lines))
print("\n".join(lines))
