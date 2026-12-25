import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
big = n > 1000
top = 10**6 if big else 4
GE, LE = ">=", "<="
notes = []


def note(a, s, p, b, t, q):
    notes.append((a, s, p, b, t, q))


def hold(a, h):
    if rng.random() < 0.5:
        return a, GE, rng.randint(max(0, h - (50000 if big else 2)), h)
    return a, LE, rng.randint(h, min(10**6, h + (50000 if big else 2)))


def anything():
    return rng.randint(1, n), rng.choice((GE, LE)), rng.randint(0, top)


if kind == "random":
    for _ in range(m):
        note(*anything(), *anything())
elif kind == "planted":
    hours = [rng.randint(0, top) for _ in range(n)]
    for _ in range(m):
        a = rng.randint(1, n)
        first = hold(a, hours[a - 1])
        second = anything()
        if rng.random() < 0.5:
            note(*first, *second)
        else:
            note(*second, *first)
elif kind == "pairs":
    for _ in range(m):
        a, b = rng.randint(1, n), rng.randint(1, n)
        if rng.random() < 0.75:
            note(a, GE, rng.randint(1, top), b, GE, rng.randint(1, top))
        else:
            v = rng.randint(top // 2, top)
            note(a, LE, v, b, LE, v)
elif kind == "chain":
    step = max(1, top // n)
    order = list(range(1, n + 1))
    rng.shuffle(order)
    note(order[0], GE, step, order[0], GE, step)
    for i in range(n - 1):
        if len(notes) >= m:
            break
        u, v = order[i], order[i + 1]
        note(u, LE, step * (i + 1) - 1, v, GE, min(top, step * (i + 2)))
elif kind == "loop":
    step = max(1, top // n)
    for i in range(1, n + 1):
        note(i, LE, step - 1, i % n + 1, GE, step)
    note(1, GE, step, 1, GE, step)
    note(n, LE, step - 1, n, LE, step - 1)
    notes = notes[:m]
elif kind == "cross":
    a, b = 1, min(2, n)
    v = rng.randint(1, top)
    w = rng.randint(1, top)
    note(a, GE, v, b, GE, w)
    note(a, GE, v, b, LE, w - 1)
    note(a, LE, v - 1, b, GE, w)
    note(a, LE, v - 1, b, LE, w - 1)
    del notes[rng.randint(0, 3):][:1]
    notes = notes[:m]
    while len(notes) < m:
        c = rng.randint(min(3, n), n)
        note(c, GE, rng.randint(0, top), c, LE, rng.randint(0, top))
elif kind == "ladder":
    hours = [rng.randint(top // 2, top) for _ in range(n)]
    while len(notes) < m:
        a = rng.randint(1, n)
        if len(notes) < m // 4:
            note(a, GE, hours[a - 1], a, GE, hours[a - 1])
        else:
            b = rng.randint(1, n)
            note(a, LE, rng.randint(0, hours[a - 1]), b, GE, rng.randint(0, hours[b - 1]))
rng.shuffle(notes)
print(n, len(notes))
for x in notes:
    print(*x)
